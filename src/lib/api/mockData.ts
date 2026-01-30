import type {
  OverviewResponse,
  TeamResponse,
  ReportsResponse,
  CardsResponse,
  InvoicesResponse,
  AccountsResponse,
} from "@/types/api";

// Mock payloads live here so API routes and UI fixtures stay in sync.
export const mockOverviewResponse: OverviewResponse = {
  data: {
    kpis: [
      {
        id: "active-users",
        label: "Active users",
        value: "18,240",
        change: "+6.4%",
        trend: "up",
      },
      {
        id: "tasks-completed",
        label: "Tasks completed",
        value: "92,118",
        change: "+12.1%",
        trend: "up",
      },
      {
        id: "productivity-score",
        label: "Productivity score",
        value: "87",
        change: "-1.2%",
        trend: "down",
      },
    ],
    weeklyActivity: [
      {
        week: "Jan 1",
        activeUsers: 12000,
        tasksCompleted: 14800,
        productivityScore: 84,
      },
      {
        week: "Jan 8",
        activeUsers: 13450,
        tasksCompleted: 16500,
        productivityScore: 88,
      },
      {
        week: "Jan 15",
        activeUsers: 15200,
        tasksCompleted: 18200,
        productivityScore: 90,
      },
      {
        week: "Jan 22",
        activeUsers: 17100,
        tasksCompleted: 20150,
        productivityScore: 87,
      },
      {
        week: "Jan 29",
        activeUsers: 16400,
        tasksCompleted: 19350,
        productivityScore: 85,
      },
      {
        week: "Feb 5",
        activeUsers: 18240,
        tasksCompleted: 22100,
        productivityScore: 87,
      },
    ],
    activity: [
      {
        id: "activity-1",
        title: "Weekly performance digest generated",
        timestamp: "Just now",
      },
      {
        id: "activity-2",
        title: "Team ops review completed",
        timestamp: "45m ago",
      },
      {
        id: "activity-3",
        title: "New workspace policies applied",
        timestamp: "2h ago",
      },
      {
        id: "activity-4",
        title: "Quarterly KPIs refreshed",
        timestamp: "Today, 9:14 AM",
      },
    ],
  },
  meta: {
    requestId: "req_9f238c",
    generatedAt: "2026-01-22T09:20:00Z",
  },
};

export const mockTeamResponse: TeamResponse = {
  data: {
    members: [
      {
        id: "member-1",
        name: "Samet Can Teke",
        email: "sssametcanteke@gmail.com",
        role: "Owner",
        status: "active",
      },
      {
        id: "member-2",
        name: "Can Teke",
        email: "sametcanteke@gmail.com",
        role: "Admin",
        status: "active",
      },
      {
        id: "member-3",
        name: "Samet Teke",
        email: "sametcanetekesct@gmail.com",
        role: "Member",
        status: "active",
      },
      {
        id: "member-4",
        name: "Samet Can T",
        email: "samet@gmail.com",
        role: "Viewer",
        status: "active",
      },
    ],
  },
  meta: {
    requestId: "req_team_9f238c",
    generatedAt: "2026-01-22T10:15:00Z",
  },
};

export const mockAccountsResponse: AccountsResponse = {
  data: {
    accounts: [
      {
        id: "acc-1",
        provider: "Google Workspace",
        type: "calendar",
        status: "connected",
        lastSyncAt: "2026-01-29T10:00:00Z",
      },
      {
        id: "acc-2",
        provider: "GitHub",
        type: "repos",
        status: "connected",
        lastSyncAt: "2026-01-29T09:30:00Z",
      },
      {
        id: "acc-3",
        provider: "Slack",
        type: "workspace",
        status: "pending",
        lastSyncAt: "2026-01-28T14:00:00Z",
      },
      {
        id: "acc-4",
        provider: "Notion",
        type: "workspace",
        status: "disconnected",
        lastSyncAt: "2026-01-20T08:00:00Z",
      },
    ],
  },
  meta: {
    requestId: "req_accounts",
    generatedAt: new Date().toISOString(),
  },
};

export const mockReportsResponse: ReportsResponse = {
  data: { reports: [] },
  meta: { requestId: "req_reports", generatedAt: new Date().toISOString() },
};

export const mockCardsResponse: CardsResponse = {
  data: { cards: [] },
  meta: { requestId: "req_cards", generatedAt: new Date().toISOString() },
};

export const mockInvoicesResponse: InvoicesResponse = {
  data: {
    invoices: [
      {
        id: "inv-1",
        invoiceNo: "INV-2026-001",
        amount: "₺2.490",
        status: "paid",
        date: "2026-01-15",
      },
      {
        id: "inv-2",
        invoiceNo: "INV-2026-002",
        amount: "₺2.490",
        status: "pending",
        date: "2026-02-01",
      },
    ],
  },
  meta: { requestId: "req_invoices", generatedAt: new Date().toISOString() },
};
