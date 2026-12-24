// Add or update one record per Asia/Dhaka date (YYYY-MM-DD) in entries.
// Fields: date (YYYY-MM-DD), earned and burned (USD), reach (people),
// receivable (invoiced amount in USD), due (invoice due date, YYYY-MM-DD
// in Asia/Dhaka), client (name).
// Omit missing fields or use null; update receivable when an amount is settled.
export const startDate = "2026-11-24";

/** @type {Array<{date: string, earned?: number | null, burned?: number | null, reach?: number | null, receivable?: number | null, due?: string, client?: string}>} */
export const entries = [
  { date: "2026-11-24", earned: 249, client: "Ryan Cady (Sitepins)" },
  { date: "2026-11-25", earned: 116.4, client: "N Tin (UiHut)" },
  {
    date: "2026-11-26",
    earned: 218.1,
    client:
      "1supernova / Barry (GHL MegaMinds $97), Christopher Staley (1supernova $100), Themefisher ($21.10)",
  },
  {
    date: "2026-12-01",
    earned: 241.06,
    client: "Ridwaan Bull (Sitepins $13.80), Themefisher ($227.26)",
  },
  { date: "2026-12-02", earned: 120, client: "Camping.care (Sitepins)" },
  {
    date: "2026-12-03",
    earned: 1144.35,
    client: "Chris Carson (EchoTwin $1,000), Themefisher ($144.35)",
  },
  {
    date: "2026-12-04",
    earned: 750,
    client: "Craig Waterfall (Crag UK) — first payment",
  },
  { date: "2026-12-07", earned: 218.8, client: "Themefisher" },
  { date: "2026-12-10", earned: 119.18, client: "Themefisher" },
  {
    date: "2026-12-11",
    earned: 100,
    client: "Josh Carlton (GHL MegaMinds)",
  },
  { date: "2026-12-12", earned: 249, client: "Chris Carson (Sitepins)" },
  {
    date: "2026-12-13",
    earned: 312,
    receivable: 300,
    due: "2026-12-26",
    client:
      "Abderrahim Mettouche (Sitepins $12), Josh Carlton (GHL MegaMinds $300 paid, $300 due)",
  },
  {
    date: "2026-12-15",
    earned: 1759.33,
    client:
      "Chris Carson (Zeon Studio $1,500), Max Sandoval (Sitepins $259.33)",
  },
  { date: "2026-12-24", earned: 110, client: "Barry (1supernova)" },
];
