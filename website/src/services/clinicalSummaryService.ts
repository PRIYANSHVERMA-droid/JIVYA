export interface ClinicalSummaryMessage {
  role: string;
  text: string;
}

export interface ClinicalSummaryResponse {
  summary: string;
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.error || "Clinical summary service is currently unavailable.");
  }

  return payload as T;
}

export const clinicalSummaryService = {
  generateClinicalSummary: (conversation: ClinicalSummaryMessage[]) =>
    request<ClinicalSummaryResponse>("/api/clinical-summary", {
      method: "POST",
      body: JSON.stringify({ conversation }),
    }),

  checkClinicalSummaryHealth: () =>
    request<{ status: string }>("/api/clinical-summary", { method: "GET" }),
};
