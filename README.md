# CyberShield Dashboard

A mini cybersecurity vulnerability management dashboard built with **React**, **Vite**, and **Tailwind CSS**.

## Features

- 🛡️ **Collapsible Sidebar** — Navigation with icon-only collapsed mode, active state highlighting, responsive mobile overlay
- 🔭 **Top Navbar** — Search bar, live scan indicator, notification dropdown, user profile menu
- 📊 **Stats Cards** — Total findings, Critical/High count, Medium count, Patched count with trend indicators
- 🎯 **Risk Distribution** — Visual color bar showing severity proportions
- ✅ **Remediation Status** — Progress bars for Open / In Progress / Patched
- 🗂️ **Vulnerability Table** — 15 mock CVEs with:
  - **Severity badges** — Critical (purple), High (red), Medium (amber), Low (green)
  - **Status badges** — Open, In Progress, Patched
  - **CVSS score bars**
  - **Filter tabs** — All / Critical / High / Medium / Low with counts
  - **Sortable columns** — ID, Severity, CVSS, Asset, Discovered date
  - **Pagination**
- 📱 **Responsive design** — Works on mobile, tablet, and desktop

## Getting Started

### Prerequisites

Install [Node.js](https://nodejs.org/) (v18 or higher) if not already installed.

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx          # Collapsible sidebar with navigation
│   ├── TopNavbar.jsx        # Top bar with search & notifications
│   └── VulnerabilityTable.jsx  # Filterable, sortable CVE table
├── pages/
│   └── Dashboard.jsx        # Main dashboard with stat cards
├── data/
│   └── vulnerabilities.js   # Mock CVE dataset
├── App.jsx                  # Root layout
├── main.jsx                 # Entry point
└── index.css                # Tailwind + custom component styles
```

## Tech Stack

| Tool | Version |
|------|---------|
| React | 18 |
| Vite | 5 |
| Tailwind CSS | 3 |
| lucide-react | 0.344 |
