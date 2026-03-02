# CyberShield Dashboard — Copilot Instructions

## Project Type
Vite + React 18 + Tailwind CSS 3 SPA

## Architecture
- `src/components/` — Reusable UI components (Sidebar, TopNavbar, VulnerabilityTable)
- `src/pages/` — Page-level views (Dashboard)
- `src/data/` — Static mock data

## Style Conventions
- Use Tailwind utility classes; custom component classes are defined in `src/index.css`
- Dark theme: `bg-slate-950` (page), `bg-slate-900` (panels), `bg-slate-800` (inputs)
- Severity colors: Critical=purple, High=red, Medium=amber, Low=emerald, Accent=cyan

## Key Components
- `Sidebar` — Collapsible (desktop) / overlay (mobile), receives `open`, `activeNav`, `onNavChange`, `onClose` props
- `TopNavbar` — Receives `onMenuToggle` prop
- `VulnerabilityTable` — Self-contained filter/sort/pagination; accepts optional `searchQuery` string prop
- `Dashboard` — Composes stat cards + table; no external data fetching

## Running
```bash
npm install && npm run dev
```
