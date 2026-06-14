# GCP Production Monitor Dashboard

A professional, standalone React dashboard built with Vite for monitoring Google Cloud Platform (GCP) metrics. Designed specifically for tech companies, featuring live-animated Mock Data, professional Grafana-style aesthetics, and multi-line percentile tracking.

## Features

*   **Professional UI/UX:** 
    *   Deep space dark mode layout with subtle radial neon backgrounds.
    *   Glassmorphism UI elements (`backdrop-filter: blur`).
    *   Sophisticated sidebar navigation and environment selector topbar.
    *   Grafana-style Canvas linear gradients under chart lines.
*   **Tech-Ready Metrics (The Golden Signals):**
    *   **CPU & Memory Utilization:** Core infrastructure scaling metrics.
    *   **Response Latency (P50 / P90 / P99):** Tracks user experience percentiles with multi-line animated charts.
    *   **5xx Error Rate:** Critical backend stability tracking.
    *   **Network Ingress & Egress:** Cost and traffic surge monitoring.
*   **Bilingual Context:** Each metric card features English and Traditional Chinese (zh-TW) explanations on *why* it is being monitored.
*   **Integration Ready:** Uses a centralized `MockData.js` utility, designed to easily be swapped out with actual calls to the `Google Cloud Monitoring API`.

## Tech Stack

*   **Framework:** React 18 + Vite
*   **Styling:** Vanilla CSS + CSS Modules
*   **Charting:** Chart.js & react-chartjs-2
*   **Icons:** Lucide React

## Getting Started

### 1. Installation

```bash
cd gcp-dashboard
npm install
```

### 2. Development Server

Start the local Vite development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

## Connecting to Real GCP Data

Currently, the dashboard uses `generateTimeSeriesData()` inside `src/utils/MockData.js` to create live animated charts.

To connect to your actual Google Kubernetes Engine (GKE) or Compute Engine metrics:

1.  Enable the **Cloud Monitoring API** in your Google Cloud Console.
2.  Create a Service Account with the `Monitoring Viewer` role and download the JSON key.
3.  Inside `src/utils/MockData.js`, implement the `fetchGcpMetrics` function using the official Google Cloud Node.js SDK (`@google-cloud/monitoring`) or REST API.
4.  Replace the React `useState` defaults in `App.jsx` to load from your custom fetch function.

## Preview

![Dashboard Preview](https://via.placeholder.com/1200x800.png?text=GCP+Dashboard+Preview)
