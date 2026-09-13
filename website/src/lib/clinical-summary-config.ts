const DEFAULT_CLINICAL_SUMMARY_API_BASE_URL =
  "https://rounds-gone-treasury-initially.trycloudflare.com";

export const CLINICAL_SUMMARY_API_BASE_URL = (
  process.env.JIVYYA_CLINICAL_SUMMARY_API_BASE_URL || DEFAULT_CLINICAL_SUMMARY_API_BASE_URL
).replace(/\/$/, "");
