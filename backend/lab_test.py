
# ---- env vars BEFORE importing torch ----
import os

workspace_root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
cache_root = os.path.join(workspace_root, ".cache")
os.makedirs(cache_root, exist_ok=True)
os.environ["PYTORCH_MPS_HIGH_WATERMARK_RATIO"] = "0.0"
os.environ["TOKENIZERS_PARALLELISM"] = "false"
os.environ["HF_HOME"] = os.path.join(cache_root, "huggingface")
os.environ["HF_DATASETS_CACHE"] = os.path.join(cache_root, "datasets")
os.environ["TRANSFORMERS_CACHE"] = os.path.join(cache_root, "transformers")
os.environ["TMPDIR"] = os.path.join(cache_root, "tmp")
for path in [os.environ["HF_HOME"], os.environ["HF_DATASETS_CACHE"], os.environ["TRANSFORMERS_CACHE"], os.environ["TMPDIR"]]:
    os.makedirs(path, exist_ok=True)

import io
import re
import json
import random
import torch
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from datasets import load_dataset, concatenate_datasets, Dataset
from transformers import (
    DonutProcessor,
    VisionEncoderDecoderModel,
    Seq2SeqTrainingArguments,
    Seq2SeqTrainer,
)

# =====================================================================
# 1. DEVICE
# =====================================================================
if torch.backends.mps.is_available() and torch.backends.mps.is_built():
    DEVICE = "mps"
elif torch.cuda.is_available():
    DEVICE = "cuda"
else:
    DEVICE = "cpu"
IS_MAC = DEVICE == "mps"
print(f"[INFO] device = {DEVICE}")

# =====================================================================
# 2. CONFIG
# =====================================================================
TASK_START = "<s_ocr>"
TASK_END   = "</s>"

MODEL_ID    = "naver-clova-ix/donut-base"
OUTPUT_DIR  = "./lab-extractor"

IMG_H, IMG_W = (384, 384) if IS_MAC else (768, 1024)
MAX_LEN      = 512

N_SYNTH_ROWS = int(os.getenv("JIVYA_LAB_SYNTH_ROWS", "1200"))
USE_CLINOCR  = False     # off — only 32 train rows, adds noise not signal

SPECIAL_TOKENS = [TASK_START, TASK_END]

# =====================================================================
# 3. LOAD NIDAANKOSHA
# =====================================================================
print("\n[INFO] Loading NidaanKosha-100k ...")
nidaan = load_dataset("ekacare/NidaanKosha-100k-V1.0")
print("[INFO] Nidaan columns:", nidaan["train"].column_names)

print("\n[DEBUG] display_ranges samples:")
for i in range(5):
    r = nidaan["train"][i]
    print(f"  {i}: type={type(r['display_ranges']).__name__} value={repr(r['display_ranges'])}")

# =====================================================================
# 4. NORMALIZE display_ranges -> "low - high" string
# =====================================================================
def normalize_range(raw) -> str:
    if raw is None:
        return ""
    if isinstance(raw, str):
        return raw.strip()
    if isinstance(raw, dict):
        lo = raw.get("low") or raw.get("min") or raw.get("lower")
        hi = raw.get("high") or raw.get("max") or raw.get("upper")
        if lo is not None and hi is not None:
            return f"{lo} - {hi}"
        return str(raw)
    if isinstance(raw, (list, tuple)):
        parts = [normalize_range(x) for x in raw]
        parts = [p for p in parts if p]
        return " | ".join(parts) if parts else ""
    return str(raw)

# =====================================================================
# 5. SYNTHETIC RENDERER
# =====================================================================
W, H = 800, 320

try:
    FONT      = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 16)
    FONT_BOLD = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 18)
except OSError:
    try:
        FONT      = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 16)
        FONT_BOLD = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 18)
    except OSError:
        FONT = FONT_BOLD = ImageFont.load_default()


def render_lab_row(row) -> Image.Image:
    img = Image.new("RGB", (W, H), "white")
    d = ImageDraw.Draw(img)

    d.text((20, 15), "LABORATORY REPORT", fill="black", font=FONT_BOLD)
    d.line([(20, 45), (W - 20, 45)], fill="black", width=1)

    name     = str(row.get("test_name", "") or "").strip()
    val      = str(row.get("value", "") or "").strip()
    unit     = str(row.get("unit", "") or "").strip()
    ref      = normalize_range(row.get("display_ranges"))
    specimen = str(row.get("specimen", "") or "").strip()
    loinc    = str(row.get("loinc", "") or "").strip()

    d.text((20,  70), f"Test: {name}",                  fill="black", font=FONT)
    d.text((20, 110), f"Result: {val} {unit}".strip(),  fill="black", font=FONT)
    d.text((20, 150), f"Reference: {ref}",              fill="black", font=FONT)
    if specimen:
        d.text((20, 190), f"Specimen: {specimen}",      fill="black", font=FONT)
    if loinc:
        d.text((20, 230), f"LOINC: {loinc}",            fill="black", font=FONT)

    d.rectangle([(10, 10), (W - 10, H - 10)], outline="black", width=1)
    return img


def augment(img: Image.Image) -> Image.Image:
    if random.random() < 0.7:
        img = img.rotate(random.uniform(-3, 3), fillcolor="white", expand=False)
    if random.random() < 0.5:
        img = img.filter(ImageFilter.GaussianBlur(random.uniform(0.3, 1.0)))
    if random.random() < 0.5:
        buf = io.BytesIO()
        img.save(buf, "JPEG", quality=random.randint(50, 85))
        buf.seek(0)
        img = Image.open(buf).convert("RGB")
    return img


def nidaan_row_to_target(row) -> str:
    obj = {
        "test_name":       str(row.get("test_name", "") or ""),
        "value":           str(row.get("value", "") or ""),
        "unit":            str(row.get("unit", "") or ""),
        "reference_range": normalize_range(row.get("display_ranges")),
        "specimen":        str(row.get("specimen", "") or ""),
        "loinc":           str(row.get("loinc", "") or ""),
    }
    return f"{TASK_START}{json.dumps(obj, ensure_ascii=False)}{TASK_END}"

# =====================================================================
# 6. BUILD SYNTHETIC DATASET
# =====================================================================
print(f"\n[INFO] Rendering {N_SYNTH_ROWS} synthetic lab images ...")
nidaan_subset = nidaan["train"].select(range(min(N_SYNTH_ROWS, len(nidaan["train"]))))


def make_synth_example(row):
    img = augment(render_lab_row(row))
    return {"image": img.convert("RGB"), "target": nidaan_row_to_target(row)}


synth_ds = nidaan_subset.map(make_synth_example, remove_columns=nidaan_subset.column_names)
print(f"[INFO] Synthetic rows: {len(synth_ds)}")

# =====================================================================
# 7. OPTIONAL CLINOCR
# =====================================================================
datasets_to_concat = [synth_ds]

if USE_CLINOCR:
    print("\n[INFO] Loading ClinOCR-Bench ...")

    def clin_parse(text: str) -> dict:
        t = str(text).replace(TASK_START, " ").replace(TASK_END, " ").strip()
        obj = {"test_name": "", "value": "", "unit": "",
               "reference_range": "", "specimen": "", "loinc": ""}

        m = re.search(r"([A-Za-z][A-Za-z0-9 \-/()]+?)\s*[:\-]?\s*"
                      r"([<>]?\s*\d+(?:[.,]\d+)?)\s*"
                      r"([a-zA-Zµ/%][a-zA-Z0-9/µ%^\-]*)", t)
        if m:
            obj["test_name"] = m.group(1).strip()
            obj["value"]     = m.group(2).replace(" ", "").replace(",", ".")
            obj["unit"]      = m.group(3).strip()
        else:
            obj["test_name"] = t[:80]

        rm = re.search(r"(?:ref(?:erence)?|range)\s*[:\-]?\s*"
                       r"([<>]?\s*\d+(?:[.,]\d+)?\s*[-–to]+\s*\d+(?:[.,]\d+)?)", t, re.I)
        if rm:
            obj["reference_range"] = rm.group(1).strip()

        return obj

    def clin_to_example(batch):
        out = {"image": [], "target": []}
        for img, gt in zip(batch["image"], batch["ground_truth"]):
            out["image"].append(img.convert("RGB"))
            body = json.dumps(clin_parse(gt), ensure_ascii=False)
            out["target"].append(f"{TASK_START}{body}{TASK_END}")
        return out

    for subset_name in ["normal", "mixed", "handwriting"]:
        try:
            sub = load_dataset("ClinOCR-Bench/ClinOCR-Bench", subset_name)
        except Exception as e:
            print(f"[WARN] Could not load ClinOCR subset '{subset_name}': {e}")
            continue

        for split in sub.keys():
            d = sub[split]
            if len(d) == 0:
                continue
            d = d.map(clin_to_example, batched=True, batch_size=16,
                      remove_columns=d.column_names)
            datasets_to_concat.append(d)
            print(f"[INFO] ClinOCR {subset_name}/{split}: {len(d)} rows")

# =====================================================================
# 8. COMBINE + SPLIT
# =====================================================================
print("\n[INFO] Combining datasets ...")
aligned = []
for d in datasets_to_concat:
    if "target" not in d.column_names:
        raise ValueError(f"Dataset missing 'target' column: {d.column_names}")
    aligned.append(d.select_columns(["image", "target"]))

combined = concatenate_datasets(aligned).shuffle(seed=42)
print(f"[INFO] Combined rows: {len(combined)}")

split = combined.train_test_split(test_size=0.1, seed=42)
train_raw, eval_raw = split["train"], split["test"]
print(f"[INFO] train={len(train_raw)}  eval={len(eval_raw)}")

# =====================================================================
# 9. PROCESSOR + MODEL
# =====================================================================
print(f"\n[INFO] Loading {MODEL_ID} ...")
processor = DonutProcessor.from_pretrained(MODEL_ID)
processor.image_processor.size = {"height": IMG_H, "width": IMG_W}
processor.image_processor.do_align_long_axis = False

model = VisionEncoderDecoderModel.from_pretrained(MODEL_ID)

# Explicitly place the model on the selected device.
model = model.to(DEVICE)
print(f"[INFO] Model device: {next(model.parameters()).device}")

# Reduce VRAM usage during training. This is especially useful on an 8 GB GPU.
if DEVICE == "cuda":
    model.gradient_checkpointing_enable()

# Add tokens + resize DECODER ONLY (encoder is Swin, has no vocab)
added = processor.tokenizer.add_tokens(SPECIAL_TOKENS, special_tokens=True)
print(f"[INFO] Added {added} tokens -> new vocab = {len(processor.tokenizer)}")

model.decoder.resize_token_embeddings(len(processor.tokenizer))
model.config.vocab_size = len(processor.tokenizer)
model.config.decoder.vocab_size = len(processor.tokenizer)

# Decoder special ids
task_start_id = processor.tokenizer.convert_tokens_to_ids(TASK_START)
eos_id        = processor.tokenizer.convert_tokens_to_ids(TASK_END)

model.config.decoder_start_token_id = task_start_id
model.config.pad_token_id           = processor.tokenizer.pad_token_id
model.config.eos_token_id           = eos_id
model.config.max_length             = MAX_LEN
model.config.early_stopping         = True
model.config.no_repeat_ngram_size   = 3
model.config.length_penalty         = 2.0
model.config.num_beams              = 2 if IS_MAC else 4

# =====================================================================
# 10. PREPROCESS
# =====================================================================
def preprocess(batch):
    images = [im.convert("RGB") for im in batch["image"]]
    pv = processor(images, return_tensors="pt").pixel_values

    labels = processor.tokenizer(
        batch["target"],
        padding="max_length",
        max_length=MAX_LEN,
        truncation=True,
        return_tensors="pt",
    ).input_ids
    labels[labels == processor.tokenizer.pad_token_id] = -100

    return {"pixel_values": pv, "labels": labels}


print("\n[INFO] Preprocessing ...")
train_ds = train_raw.map(preprocess, batched=True, batch_size=4,
                         remove_columns=train_raw.column_names)
eval_ds  = eval_raw.map(preprocess,  batched=True, batch_size=4,
                        remove_columns=eval_raw.column_names)
train_ds.set_format("torch")
eval_ds.set_format("torch")

# =====================================================================
# 11. METRICS
# =====================================================================
def metrics(eval_pred):
    preds, labels = eval_pred
    if isinstance(preds, tuple):
        preds = preds[0]
    preds  = preds.copy()
    labels = labels.copy()
    preds[preds == -100]   = processor.tokenizer.pad_token_id
    labels[labels == -100] = processor.tokenizer.pad_token_id

    p = processor.tokenizer.batch_decode(preds,  skip_special_tokens=True)
    l = processor.tokenizer.batch_decode(labels, skip_special_tokens=True)

    n = max(len(p), 1)
    exact = 0
    json_ok = 0
    for a, b in zip(p, l):
        if a.strip() == b.strip():
            exact += 1
        try:
            json.loads(a)
            json_ok += 1
        except Exception:
            pass
    return {"exact_match": exact / n, "json_parse_rate": json_ok / n}

# =====================================================================
# 12. COLLATOR
# =====================================================================
def collate(batch):
    return {
        "pixel_values": torch.stack([b["pixel_values"] for b in batch]),
        "labels":       torch.stack([b["labels"]       for b in batch]),
    }

# =====================================================================
# 13. TRAINING ARGS
# =====================================================================
# RTX 5050 has 8 GB VRAM: keep the per-device batch small and use
# gradient accumulation to maintain a larger effective batch size.
BATCH_SIZE = 1
GRAD_ACCUM = 16

args = Seq2SeqTrainingArguments(
    output_dir=OUTPUT_DIR,
    per_device_train_batch_size=BATCH_SIZE,
    per_device_eval_batch_size=BATCH_SIZE,
    gradient_accumulation_steps=GRAD_ACCUM,
    num_train_epochs=3,
    learning_rate=3e-5,
    warmup_steps=200,
    weight_decay=0.01,
    fp16=torch.cuda.is_available(),
    bf16=False,
    logging_steps=20,
    save_strategy="epoch",
    eval_strategy="epoch",
    save_total_limit=2,
    predict_with_generate=True,
    load_best_model_at_end=True,
    metric_for_best_model="exact_match",
    greater_is_better=True,
    report_to="none",
    dataloader_pin_memory=torch.cuda.is_available(),
    # Windows-safe: avoid spawning workers because setup is at module level.
    dataloader_num_workers=0,
)

# =====================================================================
# 14. TRAINER
# =====================================================================
trainer = Seq2SeqTrainer(
    model=model,
    args=args,
    train_dataset=train_ds,
    eval_dataset=eval_ds,
    data_collator=collate,
    compute_metrics=metrics,
)

# =====================================================================
# 15. TRAIN
# =====================================================================
print("\n[INFO] Starting training ...")
trainer.train()
trainer.save_model(OUTPUT_DIR)
processor.save_pretrained(OUTPUT_DIR)
print(f"\n[DONE] Saved to {OUTPUT_DIR}")

# =====================================================================
# 16. SMOKE TEST
# =====================================================================
print("\n[INFO] Smoke test on first eval sample ...")

del trainer, model
if torch.cuda.is_available():
    torch.cuda.empty_cache()

model = VisionEncoderDecoderModel.from_pretrained(OUTPUT_DIR).to(DEVICE).eval()
processor = DonutProcessor.from_pretrained(OUTPUT_DIR)
model.config.decoder_start_token_id = processor.tokenizer.convert_tokens_to_ids(TASK_START)
model.config.eos_token_id = processor.tokenizer.convert_tokens_to_ids(TASK_END)

sample = eval_raw[0]
image = sample["image"].convert("RGB")
pv = processor(image, return_tensors="pt").pixel_values.to(DEVICE)
di = torch.tensor([[model.config.decoder_start_token_id]], device=DEVICE)

with torch.no_grad():
    out = model.generate(pv, decoder_input_ids=di, max_length=MAX_LEN,
                         num_beams=2 if IS_MAC else 4, early_stopping=True)

print("\n--- PREDICTED ---")
print(processor.tokenizer.batch_decode(out, skip_special_tokens=True)[0])
print("\n--- GROUND TRUTH ---")
print(sample["target"])