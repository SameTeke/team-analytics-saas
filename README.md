# Team Analytics SaaS (Portfolio Demo)

🔗 **Live Demo:** https://team-analytics-saas.vercel.app/tr


A fictional B2B SaaS application that helps teams track productivity and activity metrics.
This project is built as a **portfolio demo**, focusing on realistic user flows, dashboards,
and scalable frontend architecture rather than backend persistence.

---

## 🎯 Project Purpose

The goal of this project is to demonstrate:
- Product-oriented frontend thinking
- Realistic SaaS user flows (auth, onboarding, dashboard, settings)
- Clean and scalable frontend architecture
- Consistent data handling without a real backend

This project intentionally uses **mock data** to keep the focus on frontend architecture and UX.

---

## 🚀 Features

- Mock authentication (login / signup)
- Multi-step onboarding flow (workspace creation & team invites)
- Team analytics dashboard with KPI cards and charts
- Team management with role handling (mock)
- Plan-based feature access (Free / Pro)
- Settings pages (profile, workspace, billing - UI only)
- Responsive dashboard layout
- Loading, empty and error states

---

## 🧠 Architecture Highlights

- **Centralized API types**  
  Shared API contracts are defined in `src/types/api.ts` to avoid duplication.

- **Single source of mock data**  
  All mock payloads live in `src/lib/api/mockData.ts` and are reused by API routes.

- **Consistent fetch layer**  
  `src/lib/api/fetchJson.ts` provides unified response and error handling across the app.

- **Thin API routes**  
  API routes such as:
  - `src/app/api/overview/route.ts`
  - `src/app/api/team/route.ts`  
  simply return mock payloads and contain no business logic.

- **Shared contracts across pages**  
  Dashboard and team pages consume the same API contracts and fetch utilities for consistency.

> Note: Since this is a portfolio demo, backend persistence is intentionally omitted.
The mock API layer is structured like a real backend to keep the frontend architecture realistic.

---

## 🛠️ Tech Stack

- **Next.js (App Router)**
- **TypeScript**
- **React Query**
- **Tailwind CSS**
- **React Hook Form + Zod**
- **Recharts**
- **Mock API (Next.js API routes)**

---

## 🧪 Demo Mode

- This application runs entirely in **demo mode**
- All data is mocked and resets on refresh or redeploy
- No real authentication or database is used

---

## 🏗️ Local Development

```bash
npm install
npm run dev
