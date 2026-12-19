# Nexa — AI Operations Workspace

Nexa is a modular, keyboard-first AI productivity platform for startups, freelancers, and boutique agencies.

## Architecture & Development Phases

- **Phase 1:** Product identity, Obsidian Editorial design system, and reusable UI primitives (`src/components/ui/`).
- **Phase 2:** App shell, navigation, command palette, and Main Dashboard.
- **Phase 3:** AI Writer and AI Assistant modules.
- **Phase 4:** Document Intelligence and Smart Task Manager.
- **Phase 5:** Workspace Analytics (Recharts).
- **Phase 6:** Separate Marketing Landing Page.
- **Phase 7:** Serverless API proxy (`/api/*`) for secure AI provider integration and rate limiting.
- **Phase 8:** Accessibility audit, bundle optimization, and deployment.

## Compliance & Product Guardrails

1. **Brand & Trademarks:** *Nexa* is a portfolio concept. Conduct trademark clearance in target jurisdictions before any commercial launch.
2. **Original Identity:** All UI components, layout architecture, and SVG marks are original.
3. **Demo Transparency:** Simulated AI responses and local mock datasets are explicitly badged as `Demo Mode`. Real AI calls are routed exclusively through server-side endpoints when configured.
4. **Data Minimization & Privacy:** Do not collect unnecessary personal data. Any future user authentication or document persistence must include clear privacy notices and safeguards aligned with applicable data protection frameworks (including India's DPDP Act).

## Local Development

```bash
npm install
npm run dev
npm run build
```
