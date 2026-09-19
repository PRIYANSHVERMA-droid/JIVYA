import { PatientDocument } from "@/types/healthcare";

export type AssistantMessageRole = "patient" | "assistant";
export interface AssistantSafetySignal { title: string; message: string; actionLabel?: string; }
export interface AssistantAction { id: "explain" | "summarize" | "view_document" | "review_history" | "continue_intake" | "prepare_visit"; label: string; }
export interface AssistantMessage { id: string; role: AssistantMessageRole; content: string; createdAt: string; documents?: PatientDocument[]; actions?: AssistantAction[]; safetySignal?: AssistantSafetySignal; audioUrl?: string; }
export interface AssistantConversation { id: string; title?: string; messages: AssistantMessage[]; }
export interface SendAssistantMessageRequest {
  conversationId?: string;
  content: string;
  documentIds: string[];
  language: string;
  action?: string;
  mode?: "general" | "recent_appointment" | "booking_assistant";
  messages?: Array<{ role: string; content: string }>;
  context?: Record<string, any>;
  bookingDetails?: Record<string, any>;
}
export interface SendAssistantMessageResponse { conversationId: string; message: AssistantMessage; }
