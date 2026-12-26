// Add or update one record per Asia/Dhaka date (YYYY-MM-DD) in entries.
// Fields: date (YYYY-MM-DD), earned and burned (USD), reach (people),
// receivable (invoiced amount in USD), due (invoice due date, YYYY-MM-DD
// in Asia/Dhaka), client (name).
// Omit missing fields or use null; update receivable when an amount is settled.
export const startDate = "2026-11-24";

/** @type {Array<{date: string, earned?: number | null, burned?: number | null, reach?: number | null, receivable?: number | null, due?: string, client?: string}>} */
export const entries = [
  {
    date: "2026-11-26",
    earned: 197,
    client:
      "Barry (1supernova, GHL MegaMinds $97), Christopher Staley (1supernova, ChatGPT $100)",
  },
  {
    date: "2026-12-03",
    earned: 1000,
    client: "Chris Carson (EchoTwin, Zeon Studio)",
  },
  {
    date: "2026-12-07",
    earned: 750,
    client: "Craig Waterfall (Crag UK, GHL MegaMinds — first payment)",
  },
  {
    date: "2026-12-11",
    earned: 100,
    client: "Josh Carlton (GHL MegaMinds)",
  },
  {
    date: "2026-12-13",
    earned: 300,
    receivable: 300,
    due: "2026-12-26",
    client: "Josh Carlton (GHL MegaMinds)",
  },
  {
    date: "2026-12-15",
    earned: 1500,
    client: "Chris Carson (Zeon Studio)",
  },
  { date: "2026-12-24", earned: 110, client: "Barry (1supernova, ChatGPT)" },
  {
    date: "2027-01-08",
    receivable: 2500,
    due: "2027-01-08",
    client: "Chris Carson (EchoTwin, robotics website — payment 1 of 2)",
  },
  {
    date: "2027-01-20",
    receivable: 2500,
    due: "2027-01-20",
    client: "Chris Carson (EchoTwin, robotics website — payment 2 of 2)",
  },
];
