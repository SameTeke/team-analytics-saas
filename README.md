# Team Analytics

A bilingual portfolio demo for managing a fictional team's workspace. Open the dashboard to review weekly activity, manage team members and create a sample report. [Try the English demo](https://team-analytics-saas.vercel.app/en) · [Türkçe demo](https://team-analytics-saas.vercel.app/tr)

## Explore the demo

1. Choose **Explore the Pro demo** on the welcome screen. It opens the dashboard with a sample session and requires no credentials.
2. Open **Team** to invite a fictional teammate or change a role. Invitations are simulated. Use **Reports** to create a draft report and try the dashboard cards.
3. To try onboarding, sign out and use the simulated signup with an example address and a made-up password. Give the workspace a name and add an optional teammate. Open workspace settings and the team list to see those choices.

The app uses sample data. The browser remembers the session, workspace settings and team membership. Reports, cards and account connections are temporary demo interactions. Billing shows example plans and invoices. Authentication, email delivery and payment processing are simulated.

## Implementation

Next.js App Router, React and TypeScript serve the interface and typed sample API routes. Forms use React Hook Form and Zod. Recharts renders the activity chart, and next-intl provides the English and Turkish interface.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000/tr` or `http://localhost:3000/en`. Run `npm run lint` and `npm run build` to check the application. Use `npm start` to serve the production build.
