// Add or update one record per Asia/Dhaka date (YYYY-MM-DD) in entries.
// Fields: date (YYYY-MM-DD), earned and burned (USD), reach (people),
// receivable (invoiced amount in USD), due (invoice due date, YYYY-MM-DD
// in Asia/Dhaka), client (name).
// Omit missing fields or use null; update receivable when an amount is settled.
export const startDate = "2026-11-24";

/** @type {Array<{date: string, earned?: number | null, burned?: number | null, reach?: number | null, receivable?: number | null, due?: string, client?: string}>} */
export const entries = [
  { date: "2026-12-03", earned: 1000, client: "Cris (EchoTwin)" },
  { date: "2026-12-04", receivable: 750, due: "2026-12-09", client: "Crag (UK)" },
];
