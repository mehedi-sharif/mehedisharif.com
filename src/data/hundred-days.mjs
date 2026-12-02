// Add or update one record per Asia/Dhaka date (YYYY-MM-DD) in entries.
// Fields: earned, burned, receivable (USD), reach (people), client (name).
// Omit missing fields or use null; update receivable when an amount is settled.
export const startDate = "2026-11-24";

/** @type {Array<{date: string, earned?: number | null, burned?: number | null, reach?: number | null, receivable?: number | null, client?: string}>} */
export const entries = [];
