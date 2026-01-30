export type KpiTrend = "up" | "down" | "flat";

export type Kpi = {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: KpiTrend;
};

export type WeeklyActivityPoint = {
  week: string;
  activeUsers: number;
  tasksCompleted: number;
  productivityScore: number;
};

export type OverviewResponse = {
  data: {
    kpis: Kpi[];
    weeklyActivity: WeeklyActivityPoint[];
    activity: {
      id: string;
      title: string;
      timestamp: string;
    }[];
  };
  meta: {
    requestId: string;
    generatedAt: string;
  };
};

export type TeamMemberRole = "Owner" | "Admin" | "Member" | "Viewer";

export type TeamMemberStatus = "active" | "invited";

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: TeamMemberRole;
  status: TeamMemberStatus;
};

export type TeamResponse = {
  data: {
    members: TeamMember[];
  };
  meta: {
    requestId: string;
    generatedAt: string;
  };
};

export type AccountStatus = "connected" | "pending" | "disconnected";

export type ConnectedAccount = {
  id: string;
  provider: string;
  type: string;
  status: AccountStatus;
  lastSyncAt: string;
};

export type AccountsResponse = {
  data: { accounts: ConnectedAccount[] };
  meta: { requestId: string; generatedAt: string };
};

export type ReportStatus = "draft" | "published" | "archived";

export type Report = {
  id: string;
  title: string;
  createdAt: string;
  status: ReportStatus;
};

export type ReportsResponse = {
  data: { reports: Report[] };
  meta: { requestId: string; generatedAt: string };
};

export type Card = {
  id: string;
  title: string;
  description: string;
  updatedAt: string;
};

export type CardsResponse = {
  data: { cards: Card[] };
  meta: { requestId: string; generatedAt: string };
};

export type InvoiceStatus = "paid" | "pending" | "overdue";

export type Invoice = {
  id: string;
  invoiceNo: string;
  amount: string;
  status: InvoiceStatus;
  date: string;
};

export type InvoicesResponse = {
  data: { invoices: Invoice[] };
  meta: { requestId: string; generatedAt: string };
};

export type ProfilePayload = {
  fullName: string;
  title: string;
  timezone: string;
  photoDataUrl?: string;
};

export type WorkspacePayload = {
  name: string;
  region: string;
};
