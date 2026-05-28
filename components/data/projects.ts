export interface Project {
  id: string;
  codename: string;
  title: string;
  date: string;
  chips: string[];
  summary: string;
  metric: string;
  links: { label: string; url: string }[];
  repoPrivate?: boolean;
}

export const projects: Project[] = [
  {
    id: "wafer",
    codename: "SILICON EYE",
    title: "AI Wafer Defect Detection",
    date: "Spring 2026 / Capstone",
    chips: ["PyTorch", "ViT", "ResNet-18", "Semi-Supervised"],
    summary:
      "Custom ViT + ResNet-18 ensemble with Supervised Contrastive Learning on the WM-811K benchmark — **0.9749 macro F1** across **nine defect classes**. Built a semi-supervised pseudo-labeling pipeline over **638K unlabeled wafer maps**, harvesting **13,672 labels at 98.3% precision** via a five-signal acceptance gate. Added L-BFGS temperature calibration and shipped a web-based real-time inference UI.",
    metric: "97.5%",
    links: [
      {
        label: "Repo ↗",
        url: "https://github.com/AmoghRavindraRao/Semiconductor-Wafer-Defect-Detection",
      },
    ],
  },
  {
    id: "autoapply",
    codename: "GHOST APPLY",
    title: "Auto-Apply Agent",
    date: "2026 / Live",
    chips: ["Python", "Claude API", "Playwright", "asyncio"],
    summary:
      "Multi-agent asyncio system built from scratch — **no LangGraph, no CrewAI**. Claude API drives per-JD resume tailoring; Playwright handles browser automation on job portals. Idempotent **four-state lifecycle** (pending → applied → failed → skipped) backed by Google Sheets. Validated on LinkedIn Easy Apply: **3 of every 5 scraped jobs** submitted without manual intervention.",
    metric: "60%",
    links: [
      {
        label: "Repo ↗",
        url: "https://github.com/rohithraju-ops/autoapply-agent",
      },
    ],
  },
  {
    id: "macro",
    codename: "MARKET LENS",
    title: "Macro-Equity Dashboard",
    date: "2026 / Live",
    chips: ["Polars", "DuckDB", "FastAPI", "React", "FRED API"],
    summary:
      "Ingests **20 years of FRED data** across **10 macro indicators** — Fed Funds Rate, CPI, GDP, 10Y-2Y yield spread — joined with S&P 500 history. Polars + DuckDB backend, FastAPI + React frontend deployed on Vercel. Anomaly-detection overlays flag dislocations across the **2008 crisis**, **COVID crash**, and **2022 rate-hike cycle**.",
    metric: "20+ yrs",
    links: [
      {
        label: "Live ↗",
        url: "https://macro-equity-dashboard-mwmd2srlr-r0ebot.vercel.app/",
      },
      {
        label: "Repo ↗",
        url: "https://github.com/rohithraju-ops/macro-equity-dashboard",
      },
    ],
  },
  {
    id: "pipeline",
    codename: "SKY WIRE",
    title: "Bluesky Firehose Streaming Lakehouse",
    date: "2026 / Completed",
    chips: ["Redpanda", "RisingWave", "Apache Iceberg", "Dagster", "dbt", "MinIO", "Streamlit", "Docker"],
    summary:
      "Real-time streaming lakehouse on the Bluesky Jetstream WebSocket firehose, ingesting live social posts through Redpanda into RisingWave with **7 materialized views** for continuous SQL analytics. Sunk processed streams to Apache Iceberg on MinIO via a **60s commit cadence**, with a dbt-DuckDB batch layer orchestrated on Dagster across **8 software-defined assets**. Benchmarked at **p50 event-time latency of ~54s**, verified exactly-once delivery across **50,000 test markers** with **0 duplicates and 0 missing events**.",
    metric: "54s p50",
    links: [
      {
        label: "Repo ↗",
        url: "https://github.com/rohithraju-ops/bluesky-lakehouse",
      },
    ],
  },
];
