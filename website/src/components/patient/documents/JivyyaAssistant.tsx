"use client";

import * as React from "react";
import { MessageSquare, X, Send, Paperclip, Loader2, Sparkles, FileText, HeartPulse, Calendar, Mic, Settings, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { PatientDocument } from "@/types/healthcare";
import { MedicalDocumentUploader } from "./MedicalDocumentUploader";
import { processUserMessage } from "@/services/documentService";
import { formatFileSize } from "@/services/documentService";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  attachedDocuments?: PatientDocument[];
}

interface JivyyaAssistantProps {
  availableDocuments?: PatientDocument[];
  className?: string;
}

const SUGGESTED_ACTIONS = [
  { label: "Explain my report", icon: FileText },
  { label: "Summarize my documents", icon: Sparkles },
  { label: "Record my symptoms", icon: HeartPulse },
  { label: "Prepare for my appointment", icon: Calendar },
  { label: "What should I ask my doctor?", icon: Mic },
];

export function JivyyaAssistant({
  availableDocuments = [],
  className = "",
}: JivyyaAssistantProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [inputValue, setInputValue] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [selectedDocs, setSelectedDocs] = React.useState<PatientDocument[]>([]);
  const [showSuggestions, setShowSuggestions] = React.useState(true);
  const [uploaderKey, setUploaderKey] = React.useState(0);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() && selectedDocs.length === 0) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: inputValue,
      timestamp: new Date(),
      attachedDocuments: selectedDocs.length > 0 ? selectedDocs : undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setShowSuggestions(false);
    setIsLoading(true);

    try {
      const { response, context } = await processUserMessage(
        userMessage.content,
        selectedDocs.map((d) => d.id)
      );

      const assistantMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: response,
        timestamp: new Date(),
        attachedDocuments: context,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: "I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setSelectedDocs([]);
      setUploaderKey((k) => k + 1);
    }
  };

  const handleSuggestionClick = (label: string) => {
    setInputValue(label);
    handleSendMessage();
  };

  const handleFileUploadComplete = (files: any[]) => {
    // Files are uploaded, we can reference them in next message
  };

  const handleAttachClick = () => {
    setUploaderKey((k) => k + 1);
  };

  const toggleDocSelection = (doc: PatientDocument) => {
    setSelectedDocs((prev) =>
      prev.some((d) => d.id === doc.id)
        ? prev.filter((d) => d.id !== doc.id)
        : [...prev, doc]
    );
  };

  const removeAttachedDoc = (docId: string) => {
    setSelectedDocs((prev) => prev.filter((d) => d.id !== docId));
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-brand-600 text-white shadow-lg hover:shadow-xl hover:bg-brand-700 active:scale-95 transition-all duration-200 flex items-center justify-center animate-in bounce-in duration-300"
        aria-label="Open JIVYYA Assistant"
      >
        <MessageSquare className="w-7 h-7" />
      </button>
    );
  }

  return (
    <>
      {/* Backdrop on mobile */}
      <div
        className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Assistant Panel */}
      <div
        className={`
          fixed inset-y-0 right-0 z-50 flex flex-col bg-bg-elevated border-l border-border-primary shadow-modal
          lg:relative lg:z-auto lg:shadow-none lg:border-none lg:bg-transparent lg:max-w-lg lg:rounded-2xl lg:border lg:border-border-primary
          ${className}
          animate-in slide-in-from-right duration-300 lg:animate-none
        `}
        style={{ width: "100%", maxWidth: "420px" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border-primary lg:p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-brand-600" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">JIVYYA Assistant</h3>
              <p className="text-xs text-text-muted">Hi! I can help you prepare for your visit.</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)} className="lg:hidden min-w-[44px] min-h-[44px]">
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 lg:p-5">
          {messages.length === 0 && showSuggestions && (
            <div className="space-y-3">
              <p className="text-sm text-text-secondary text-center">
                Try one of these to get started:
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {SUGGESTED_ACTIONS.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => handleSuggestionClick(action.label)}
                    leftIcon={<action.icon className="w-3.5 h-3.5" />}
                    className="min-h-[40px]"
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`
                  w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0
                  ${msg.role === "user"
                    ? "bg-brand-100 dark:bg-brand-900/50 text-brand-600"
                    : "bg-brand-100 dark:bg-brand-900/50 text-brand-600"}
                `}
              >
                {msg.role === "user" ? (
                  <MessageSquare className="w-4 h-4" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
              </div>
              <div
                className={`
                  max-w-[80%] p-3 rounded-2xl
                  ${msg.role === "user"
                    ? "bg-brand-600 text-white rounded-br-md"
                    : "bg-bg-secondary border border-border-primary rounded-bl-md"}
                `}
              >
                <p className="text-sm leading-relaxed">{msg.content}</p>
                {msg.attachedDocuments && msg.attachedDocuments.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {msg.attachedDocuments.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center gap-2 p-2 bg-bg-tertiary/50 rounded-lg border border-border-primary"
                      >
                        <FileText className="w-4 h-4 text-text-muted" />
                        <span className="text-xs text-text-secondary truncate flex-1">{doc.name}</span>
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-[10px] text-text-muted mt-1 text-right">
                  {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4 text-brand-600" />
              </div>
              <div className="p-3 bg-bg-secondary border border-border-primary rounded-2xl rounded-bl-md">
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 text-brand-600 animate-spin" />
                  <span className="text-sm text-text-secondary">Thinking...</span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Attached Documents Preview */}
        {selectedDocs.length > 0 && (
          <div className="border-t border-border-primary p-4 bg-bg-tertiary/30">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-text-secondary">Attached ({selectedDocs.length})</span>
              <Button variant="ghost" size="sm" onClick={() => setSelectedDocs([])}>
                <X className="w-3.5 h-3.5" />
              </Button>
            </div>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {selectedDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center gap-2 p-2 bg-bg-secondary rounded-lg border border-border-primary"
                >
                  <FileText className="w-4 h-4 text-text-muted" />
                  <span className="text-xs text-text-secondary truncate flex-1">{doc.name}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeAttachedDoc(doc.id)}
                    className="min-w-[28px] min-h-[28px] p-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="p-4 border-t border-border-primary lg:p-5">
          <MedicalDocumentUploader
            key={uploaderKey}
            compact
            showHeader={false}
            onUploadComplete={handleFileUploadComplete}
            onClose={() => setUploaderKey((k) => k + 1)}
          />

          <div className="flex items-end gap-2 mt-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleAttachClick}
              disabled={isLoading}
              className="min-w-[44px] min-h-[44px]"
              aria-label="Attach document"
            >
              <Paperclip className="w-5 h-5" />
            </Button>
            <div className="flex-1 relative">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Ask about your documents, symptoms, or appointments..."
                rows={2}
                disabled={isLoading}
                className="w-full px-4 py-3 pr-12 bg-bg-secondary border border-border-primary rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                style={{ minHeight: "44px" }}
              />
            </div>
            <Button
              variant="primary"
              size="md"
              onClick={handleSendMessage}
              disabled={!inputValue.trim() && selectedDocs.length === 0 || isLoading}
              className="min-w-[44px] min-h-[44px]"
              aria-label="Send message"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </Button>
          </div>

          <p className="text-[10px] text-text-muted text-center mt-2">
            This assistant provides informational support only and does not replace medical advice from your doctor.
          </p>
        </div>
      </div>
    </>
  );
}