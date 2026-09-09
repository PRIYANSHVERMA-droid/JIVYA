import { AssistantConversation, SendAssistantMessageRequest, SendAssistantMessageResponse } from "@/types/assistant";

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, { ...init, headers: { "Content-Type": "application/json", ...init?.headers } });
  if (!response.ok) throw new Error((await response.json().catch(() => null))?.error || "JIVYYA Assistant is temporarily unavailable.");
  return response.json() as Promise<T>;
}
export const assistantService = {
  startConversation: () => request<AssistantConversation>("/api/assistant/conversations", { method: "POST", body: JSON.stringify({}) }),
  getConversationHistory: () => request<AssistantConversation[]>("/api/assistant/conversations"),
  sendMessage: (payload: SendAssistantMessageRequest) => request<SendAssistantMessageResponse>("/api/assistant/messages", { method: "POST", body: JSON.stringify(payload) }),
};
