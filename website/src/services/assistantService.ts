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
    const message =
      payload?.error ||
      payload?.detail ||
      payload?.message?.content ||
      payload?.message?.error ||
      "JIVYYA Assistant is temporarily unavailable.";

    throw new Error(
      /bad auth|authentication failed|unauthorized/i.test(message)
        ? "JIVYYA Assistant is temporarily unavailable. Please sign in again and try."
        : message
    );
  }

  return payload as T;
}

export const assistantService = {
  startConversation: () => request<AssistantConversation>("/api/assistant/conversations", { method: "POST", body: JSON.stringify({}) }),
  getConversationHistory: () => request<AssistantConversation[]>("/api/assistant/conversations"),
  sendMessage: (payload: SendAssistantMessageRequest) => request<SendAssistantMessageResponse>("/api/assistant/messages", { method: "POST", body: JSON.stringify(payload) }),
};
