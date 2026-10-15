export const CLINICAL_SUMMARY_API_BASE_URL = (
  process.env.JIVYYA_CLINICAL_SUMMARY_API_BASE_URL ||
  process.env.JIVYYA_ASSISTANT_API_BASE_URL ||
  ""
).replace(/\/$/, "");
