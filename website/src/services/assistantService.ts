import { AssistantConversation, SendAssistantMessageRequest, SendAssistantMessageResponse } from "@/types/assistant";

function isAssistantRuntimeFailure(payload: any): boolean {
  const errorText = [
    payload?.error,
    payload?.detail,
    payload?.message?.content,
    payload?.message?.error,
    payload?.assistant_message,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return (
    errorText.includes("bad auth") ||
    errorText.includes("authentication failed") ||
    errorText.includes("unauthorized") ||
    errorText.includes("assistant api unavailable") ||
    errorText.includes("temporarily unavailable")
  );
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, { ...init, headers: { "Content-Type": "application/json", ...init?.headers } });
  const payload = await response.json().catch(() => null);

  if (!response.ok || isAssistantRuntimeFailure(payload)) {
    const message = payload?.error || payload?.detail || "";
    console.warn("[JIVYYA Assistant request failed]", {
      status: response.status,
      detail: message,
    });
    throw new Error("JIVYYA Intelligence is temporarily unavailable. Please try again.");
  }

  return payload as T;
}

export const assistantService = {
  startConversation: () => request<AssistantConversation>("/api/assistant/conversations", { method: "POST", body: JSON.stringify({}) }),
  getConversationHistory: () => request<AssistantConversation[]>("/api/assistant/conversations"),
  sendMessage: (payload: SendAssistantMessageRequest) => request<SendAssistantMessageResponse>("/api/assistant/messages", { method: "POST", body: JSON.stringify(payload) }),
  getSummary: (conversationId?: string, patientId?: string) => {
    const params = new URLSearchParams();
    if (conversationId) params.append("conversationId", conversationId);
    if (patientId) params.append("patientId", patientId);
    return request<{ success: boolean; summary?: any; summaries?: any[] }>(`/api/assistant/summary?${params.toString()}`);
  },
  generateSummary: (payload: { conversationId?: string; patientId?: string; text?: string; messages?: any[] }) =>
    request<{ success: boolean; summary?: any }>("/api/assistant/summary", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
