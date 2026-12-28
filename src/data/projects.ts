export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  categories: ('analytics' | 'engineering')[];
  datasetLabel: string;
  summary: string;
  heroMetric: string;
  repoUrl: string;
  biTool: string;
  stack: string[];
  thumbnail: string;
  thumbnailAlt: string;
  kpis: { label: string; value: string }[];
  problem: string;
  architecture: { stage: string; detail: string }[];
  findings: string[];
  engineeringHighlights: string[];
  dataNotes: string;
  gallery: { src: string; caption: string }[];
}

export const projects: Project[] = [
  {
    slug: 'caresync',
    title: 'CareSync Clinical Insights',
    subtitle: 'End-to-End Healthcare Analytics & BI Platform',
    categories: ['analytics', 'engineering'],
    datasetLabel: 'Synthetic Data',
    summary:
      '4-page interactive clinical dashboard powered by a metadata-driven Azure ELT and Medallion pipeline covering 5,000 patients, 50 hospitals, and 8.2K lab tests.',
    heroMetric: '8.2K lab tests · 50 hospitals · 4-page BI',
    repoUrl: 'https://github.com/YOUR_GITHUB_USERNAME/caresync-clinical-insights',
    biTool: 'Databricks AI/BI Dashboards',
    stack: [
      'SQL',
      'Python',
      'PySpark',
      'Azure Data Factory',
      'Azure Databricks',
      'Delta Lake',
      'ADLS Gen2',
      'PostgreSQL',
      'Azure SQL',
      'Logic Apps',
    ],
    thumbnail: '/images/caresync/page-1-executive-overview.webp',
    thumbnailAlt: 'CareSync Clinical Insights Executive Overview Dashboard',
    kpis: [
      { label: 'Total Lab Tests', value: '8.2K' },
      { label: 'Patients', value: '5K' },
      { label: 'Hospitals', value: '50' },
      { label: 'Abnormal Rate', value: '22.2%' },
      { label: 'Critical Rate', value: '8.3%' },
      { label: 'Critical Patients', value: '661 (13.2%)' },
    ],
    problem:
      'Hospital, doctor, patient, and lab-test records sat across separate relational (PostgreSQL) and CSV sources—making it hard to monitor abnormal/critical lab rates, hospital-level outliers, and high-risk patients from one reliable analytics layer.',
    architecture: [
      { stage: 'Sources', detail: 'PostgreSQL (hospitals, doctors, patients) + ADLS Gen2 CSV (lab results, insurers)' },
      { stage: 'Ingestion (ADF)', detail: '3 reusable metadata-driven ADF pipelines replacing 8 table-specific workflows' },
      { stage: 'Bronze → Silver → Gold', detail: 'Azure Databricks, PySpark & Delta Lake cleansing, deduplication, and watermark loads' },
      { stage: 'Monitoring', detail: 'Azure SQL audit logs, Logic Apps & Key Vault daily HTML health reports (8 configured tables)' },
      { stage: 'BI Layer', detail: '4-page interactive dashboard: Executive, Hospital Performance, Lab Trends & Patient 360' },
    ],
    findings: [
      'Hospital outliers: Columbus Medical Center peaked at ~30% abnormal rate (vs. 22.2% avg), while Boston Care Center led critical rate at ~13% (vs. 8.3% avg).',
      'Seasonal / test variance: Thyroid Panel abnormal rate peaked at 29.1% in Q4 2025 across five tracked lab panels.',
      'Even operational cadence: Average tests per hospital-day stayed flat between weekdays (1.23) and weekends (1.23).',
      'Insurer & cohort spread: Compared abnormal rates across 25 insurance providers and built a Patient 360 watchlist isolating 661 patients with at least one critical result.',
    ],
    engineeringHighlights: [
      'Replaced 8 table-specific ingestion workflows with 3 reusable, metadata-driven ADF pipelines driven by a control table.',
      'Implemented watermark-based incremental loading (dynamic SQL, MERGE/APPEND) to process delta records efficiently.',
      'Published 14 analytics-ready Delta tables across Bronze, Silver, and Gold layers with automated failure tracking and run recovery.',
      'Built reliability notes directly into the dashboard flagging sparse post-Jan 2026 periods (7–23 vs. ~600–670 tests/month) to prevent misreading volatile small-sample rates.',
    ],
    dataNotes:
      'Built on synthetic healthcare data. Data coverage is dense from Jan 2025 – Jan 2026 (~600–670 tests/month); sparse months from Feb 2026 onward are explicitly flagged on the Lab Test Trends page.',
    gallery: [
      { src: '/images/caresync/page-1-executive-overview.webp', caption: 'Page 1 — Executive Overview: headline KPIs, monthly trend, test mix & risk segments' },
      { src: '/images/caresync/page-2-hospital-performance.webp', caption: 'Page 2 — Hospital Performance: abnormal/critical outliers & 50-hospital scorecard' },
      { src: '/images/caresync/page-3-lab-test-trends.webp', caption: 'Page 3 — Lab Test Trends: heatmap, quarterly matrix & sparse-data reliability note' },
      { src: '/images/caresync/page-4-patient-360.webp', caption: 'Page 4 — Patient 360: demographics, 25 insurers & critical-result patient watchlist' },
    ],
  },
  {
    slug: 'finguard',
    title: 'FinGuard Fraud & Transaction Monitoring',
    subtitle: 'Real-Time Streaming Fraud Analytics Platform',
    categories: ['analytics', 'engineering'],
    datasetLabel: 'Synthetic Data',
    summary:
      '10-page Databricks AI/BI fraud and RFM dashboard powered by Azure Event Hubs, Auto Loader, and a Unity Catalog Bronze–Silver–Gold streaming pipeline.',
    heroMetric: '10-page BI · 12 models · 1→5 match recovery',
    repoUrl: 'https://github.com/YOUR_GITHUB_USERNAME/finguard-fraud-monitoring',
    biTool: 'Databricks AI/BI Dashboards',
    stack: [
      'SQL',
      'Python',
      'PySpark',
      'Azure Event Hubs',
      'Auto Loader',
      'Azure Databricks',
      'Lakeflow SDP',
      'Delta Lake',
      'Unity Catalog',
      'PostgreSQL',
    ],
    thumbnail: '/images/finguard/page-1-executive-summary.webp',
    thumbnailAlt: 'FinGuard Fraud and Transaction Monitoring Executive Summary Dashboard',
    kpis: [
      { label: 'Transactions', value: '8.1K' },
      { label: 'Watchlist Fraud Rate', value: '1.93%' },
      { label: 'Over-Limit Rate', value: '41.45%' },
      { label: 'Blacklisted Vol. Share', value: '7.5%' },
      { label: 'Customer Activation', value: '62.7%' },
      { label: 'Dashboard Scope', value: '10 pages · 12 models' },
    ],
    problem:
      'Card fraud requires detecting compromised cards and limit breaches as transactions arrive—not in a next-morning batch report—while giving analysts unified KPIs for fraud risk, alert SLAs, merchants, and customer value.',
    architecture: [
      { stage: 'Sources', detail: 'Azure Event Hubs (card transactions), UC Volume JSON (watchlist) & PostgreSQL (customers, merchants)' },
      { stage: 'Bronze', detail: 'Kafka-protocol streaming read + Auto Loader (cloudFiles) preserving raw payloads & lineage metadata' },
      { stage: 'Silver', detail: 'Explicit StructType schema parsing + Lakeflow SDP expectations (expect_or_drop on keys, warn on amount)' },
      { stage: 'Gold & Alerts', detail: 'Stream–static limit joins, watermarked stream–stream watchlist joins, tumbling/sliding windows & SMTP sinks' },
      { stage: 'BI Layer', detail: '10-page Databricks AI/BI dashboard with 12 governed metric models & Guide/Definitions page' },
    ],
    findings: [
      'Risk concentration: 20 blacklisted merchants accounted for 7.5% of total synthetic volume (~$117.2M), with peak fraud rates in Fuel (~4.8%) and Mastercard (~3.4%).',
      'Alert breakdown: Surfaced 3.4K total alerts (3.35K high-value over-limit alerts and 82 watchlist-card alerts) alongside a 6-signal rules-based risk tiering scorecard.',
      'Customer value (RFM): Segmented 2.01K customers using NTILE(5) scoring—62.7% active vs. 749 inactive—showing volume concentrated in Big Spenders, Champions, and Loyal tiers.',
      'Velocity monitoring: Tracked 1.27K card-hour velocity breaches across 820 cards plus alert SLA & notification-status audit logs.',
    ],
    engineeringHighlights: [
      'Debugging win: Reconciling Gold streaming alerts against Silver batch joins exposed out-of-order watchlist drops (1 alert vs. 5 valid matches); adjusting watermarking (5 → 100 min) restored full match recall in testing.',
      'Operational safety: Added an alert go-live cutoff timestamp, TEST_RECIPIENT redirect, separate audit logs, and a SEND_EMAILS kill switch (BYPASSED logging) inside ForEachBatch sinks.',
      'Standardised KPIs across all 10 pages using COUNT(DISTINCT transaction_id) to prevent join inflation and ROW_NUMBER() deduplication for Merchant 360.',
    ],
    dataNotes:
      'Uses 100% synthetic card, merchant, and watchlist data generated via Python. Monetary totals reflect unadjusted mixed-currency synthetic test values; historical test timestamps affect batch-vs-live SLA metrics.',
    gallery: [
      { src: '/images/finguard/page-1-executive-summary.webp', caption: 'Page 1 — Executive Summary: volume, fraud rate, alerts & RFM overview' },
      { src: '/images/finguard/page-3-fraud-risk.webp', caption: 'Page 3 — Fraud & Risk: category, card-type & risk-band breakdown' },
      { src: '/images/finguard/page-4-merchant-360.webp', caption: 'Page 4 — Merchant 360: blacklisted volume share & merchant master register' },
      { src: '/images/finguard/page-7-rfm.webp', caption: 'Page 7 — Customer Value (RFM): NTILE(5) segments & spend concentration' },
      { src: '/images/finguard/page-8-alerts-ops.webp', caption: 'Page 8 — Alerts & Operations: email audit logs & pipeline freshness' },
      { src: '/images/finguard/page-9-sla-velocity.webp', caption: 'Page 9 — Alert SLA & Velocity: detection latency bands & card-hour bursts' },
    ],
  },
];