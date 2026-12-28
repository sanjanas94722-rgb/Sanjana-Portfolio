export const site = {
  name: 'Sanjana', // e.g., Sanjana
  role: 'Data Analyst',
  location: 'Bengaluru, India', // e.g., Bangalore, India
  availability: 'Open to Data Analyst roles',
  tagline:
    'Building reliable SQL, Python, and Azure data pipelines and translating complex operational and financial data into decision-ready BI dashboards.',
  email: 'sanjanas94722@gmail.com',
  github: 'https://github.com/sanjanas94722-rgb',
  linkedin: 'https://linkedin.com/in/raisanjana',
  resumePath: '/resume/Resume.pdf',

  stats: [
    { label: 'Regulated Finance Exp.', value: '2 yrs', note: 'Credit-card analytics & workflows' },
    { label: 'Certifications', value: 'PL-300 · AZ-900', note: '+ Python PCAP' },
    { label: 'Postgraduate Degree', value: 'MSc Analytics', note: 'Queen Mary University of London' },
    { label: 'Portfolio Platforms', value: '2 End-to-End', note: 'Azure · Databricks · SQL · BI' },
  ],

  experience: {
    title: 'Analyst',
    company: 'SBI Card', // Or 'SBI Card' if comfortable
    period: '06/2022 – 03/2024',
    location: 'Gurugram, India',
    highlights: [
      {
        tag: 'Funnel Analytics',
        text: 'Analysed application, workflow, and Video KYC logs in SQL to isolate top failure causes, recommending pre-call readiness checks and a daily delayed-cases tracker—cutting delays by 20% across digital card applications.',
        // TODO: Add your verified scope once confirmed (e.g., "~5,000 monthly apps")
      },
      {
        tag: 'Process Automation',
        text: 'Identified a manual bottleneck in card upgrade processing through queue-log analysis and proposed a bulk-upload workflow with automated row-level validation, reducing manual effort by >90% (~16.5 hrs/week → ~1 hr/week) while meeting regulatory requirements.',
      },
      {
        tag: 'Reporting & ETL',
        text: 'Automated recurring MIS reporting using incremental SQL queries, Python (SQLAlchemy, pandas), and cron with data-quality checks and failure alerts, saving ~4 hrs/week (~200+ hrs/year) and ensuring reliable Power BI delivery.',
      },
      {
        tag: 'Decisioning Data',
        text: 'Reduced duplicate-account false rejects on >180-day inactive accounts by 43%, mapping closure reason and date across 6 connected systems into the decisioning engine to boost returning-customer approvals without weakening safeguards.',
      },
    ],
  },

  skills: [
    {
      group: 'Analytics & BI',
      items: ['Power BI', 'DAX', 'Power Query', 'Databricks AI/BI', 'KPI Design', 'RFM Segmentation', 'EDA', 'Excel'],
    },
    {
      group: 'Programming & Querying',
      items: ['SQL', 'Python', 'pandas', 'SQLAlchemy', 'PySpark'],
    },
    {
      group: 'Cloud & Data Engineering',
      items: ['Microsoft Azure', 'Azure Data Factory', 'Azure Databricks', 'Delta Lake', 'ADLS Gen2', 'Event Hubs (Kafka)', 'Auto Loader', 'Medallion Architecture'],
    },
    {
      group: 'Databases & Governance',
      items: ['PostgreSQL', 'Azure SQL Database', 'SQL Server', 'Unity Catalog', 'Data Quality', 'cron', 'Git / GitHub'],
    },
  ],

  certificates: [
    { name: 'Microsoft Power BI Data Analyst Associate (PL-300)', year: 'YEAR' },
    { name: 'Microsoft Azure Fundamentals (AZ-900)', year: 'YEAR' },
    { name: 'Certified Associate Python Programmer (PCAP)', year: 'YEAR' },
  ],

  education: [
    {
      degree: 'MSc Data Analytics',
      school: 'Queen Mary University of London',
      location: 'London, UK',
      dates: 'MM/YYYY – MM/YYYY',
      note: 'GRADE / CLASSIFICATION (optional)',
    },
    {
      degree: 'B.Tech in Computer Science',
      school: 'Kalinga Institute of Industrial Technology',
      location: 'Bhubaneswar, India',
      dates: 'YYYY – YYYY',
      note: 'CGPA (optional)',
    },
  ],
};