import { AssistantMessage } from "@/types/assistant";

export interface ClinicalHistory {
  chief_complaint: string;
  symptom_onset: string;
  symptom_location: string;
  symptom_quality: string;
  symptom_severity: string;
  symptom_progression: string;
  associated_symptoms: string;
  current_medications: string;
  past_medical_history: string;
  past_surgical_history: string;
  family_history: string;
  lifestyle: string;
  prior_test_result: string;
  red_flag: boolean;
}

const EMPTY_HISTORY: ClinicalHistory = {
  chief_complaint: "",
  symptom_onset: "",
  symptom_location: "",
  symptom_quality: "",
  symptom_severity: "",
  symptom_progression: "",
  associated_symptoms: "",
  current_medications: "",
  past_medical_history: "",
  past_surgical_history: "",
  family_history: "",
  lifestyle: "",
  prior_test_result: "",
  red_flag: false,
};

const redFlagPattern = /chest pain|heart attack|can't breathe|cannot breathe|shortness of breath|severe bleeding|unconscious|stroke|sudden numbness|slurred speech/i;

function clean(value: string | undefined) {
  return value?.replace(/\s+/g, " ").trim() || "";
}

function sentenceCase(value: string) {
  const normalized = clean(value).replace(/^i\s+(have|am having)\s+/i, "");
  if (!normalized) return "";
  if (/stomach pain|abdominal pain|belly pain/i.test(normalized)) return "Abdominal pain";
  return normalized.charAt(0).toUpperCase() + normalized.slice(1).replace(/[.!?]+$/, "");
}

function answerForQuestion(messages: AssistantMessage[], questionPattern: RegExp) {
  for (let index = 0; index < messages.length - 1; index += 1) {
    const assistant = messages[index];
    const answer = messages[index + 1];
    if (assistant.role === "assistant" && answer.role === "patient" && questionPattern.test(assistant.content)) {
      return clean(answer.content);
    }
  }
  return "";
}

function explicitField(messages: AssistantMessage[], pattern: RegExp) {
  const patientText = messages
    .filter((message) => message.role === "patient")
    .map((message) => message.content)
    .join(" ");
  const match = patientText.match(pattern);
  return clean(match?.[1]);
}

export function extractClinicalHistory(messages: AssistantMessage[]): ClinicalHistory {
  const firstPatientMessage = messages.find((message) => message.role === "patient");
  const patientText = messages
    .filter((message) => message.role === "patient")
    .map((message) => message.content)
    .join(" ");

  return {
    ...EMPTY_HISTORY,
    chief_complaint: sentenceCase(firstPatientMessage?.content || ""),
    symptom_onset: answerForQuestion(messages, /how long|when did|start|began|onset/i),
    symptom_location: answerForQuestion(messages, /where|exactly|location|side/i),
    symptom_quality: answerForQuestion(messages, /what does .* feel|quality|describe the pain|type of pain/i),
    symptom_severity: answerForQuestion(messages, /severity|intensity|pain scale|out of 10|mild, moderate, or severe/i),
    symptom_progression: answerForQuestion(messages, /better or worse|getting worse|progress|change over time/i),
    associated_symptoms: answerForQuestion(messages, /associated|other symptoms|anything else/i),
    current_medications: explicitField(messages, /(?:medications?|medicines?)\s*(?:are you taking|:)?\s*([^.!?]+)/i),
    past_medical_history: explicitField(messages, /(?:past medical history|medical conditions?|previous conditions?)\s*(?:include|:)?\s*([^.!?]+)/i),
    past_surgical_history: explicitField(messages, /(?:past surgical history|previous surgeries|operations?)\s*(?:include|:)?\s*([^.!?]+)/i),
    family_history: explicitField(messages, /family history\s*(?:of|:)?\s*([^.!?]+)/i),
    lifestyle: explicitField(messages, /lifestyle\s*(?:include|:)?\s*([^.!?]+)/i),
    prior_test_result: explicitField(messages, /(?:prior|previous) (?:test|investigation|report)\s*(?:result|:)?\s*([^.!?]+)/i),
    red_flag: redFlagPattern.test(patientText),
  };
}

function value(field: string) {
  return clean(field) || "Not reported";
}

export function buildClinicalSummary(history: ClinicalHistory) {
  const gaps = [
    ["associated_symptoms", "Associated symptoms"],
    ["current_medications", "Current medications"],
    ["past_medical_history", "Relevant past medical history"],
    ["family_history", "Family history"],
  ] as const;
  const missingFields = gaps
    .filter(([field]) => !clean(history[field]))
    .map(([, label]) => label);

  return [
    "CLINICAL HISTORY SUMMARY",
    "",
    "Chief Complaint",
    `• ${value(history.chief_complaint)}`,
    "",
    "History of Presenting Complaint",
    `• Onset: ${value(history.symptom_onset)}`,
    `• Location: ${value(history.symptom_location)}`,
    `• Quality: ${value(history.symptom_quality)}`,
    `• Severity: ${value(history.symptom_severity)}`,
    `• Progression: ${value(history.symptom_progression)}`,
    "",
    "Associated Symptoms",
    `• ${value(history.associated_symptoms)}`,
    "",
    "Current Medications",
    `• ${value(history.current_medications)}`,
    "",
    "Past Medical History",
    `• ${value(history.past_medical_history)}`,
    "",
    "Past Surgical History",
    `• ${value(history.past_surgical_history)}`,
    "",
    "Family History",
    `• ${value(history.family_history)}`,
    "",
    "Lifestyle",
    `• ${value(history.lifestyle)}`,
    "",
    "Previous Tests / Investigations",
    `• ${value(history.prior_test_result)}`,
    "",
    "Red-Flag Screening",
    `• ${history.red_flag ? "Red flag identified — clinician attention required" : "No red flag reported during this interaction"}`,
    "",
    "Information Gaps",
    missingFields.length > 0 ? missingFields.map((gap) => `• ${gap}`).join("\n") : "• None identified",
    "",
    "NOTE",
    "This summary is generated from the patient's conversation and is",
    "intended to support clinician review. It is not a diagnosis.",
  ].join("\n");
}

export function buildClinicalSummaryFromMessages(messages: AssistantMessage[]) {
  return buildClinicalSummary(extractClinicalHistory(messages));
}