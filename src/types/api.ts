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
