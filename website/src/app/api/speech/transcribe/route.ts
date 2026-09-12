import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const DEFAULT_SPEECH_API_URL = "http://127.0.0.1:8000/api/speech/transcribe";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const audio = formData.get("file") || formData.get("audio");

    if (!(audio instanceof File)) {
      return NextResponse.json({ error: "Audio file is required." }, { status: 400 });
    }

    const upstreamFormData = new FormData();
    upstreamFormData.append("file", audio, audio.name || "voice-message.webm");

    const response = await fetch(
      process.env.SPEECH_API_URL || DEFAULT_SPEECH_API_URL,
      { method: "POST", body: upstreamFormData, cache: "no-store" }
    );
    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      return NextResponse.json(
        { error: payload?.detail || payload?.error || "Speech transcription failed." },
        { status: response.status }
      );
    }

    const text = payload?.text || payload?.transcript || payload?.transcription || payload?.data?.text || "";
    return NextResponse.json({ text, ...payload });
  } catch (error) {
    console.error("[Speech Transcription Error]:", error);
    return NextResponse.json(
      { error: "Speech service is unavailable. Check that the speech API is running." },
      { status: 503 }
    );
  }
}