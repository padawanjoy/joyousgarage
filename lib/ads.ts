// Preview deployments and local dev must not load AdSense: they show up as separate sites and skew the reports.
export const ADS_ENABLED = process.env.VERCEL_ENV === "production";
