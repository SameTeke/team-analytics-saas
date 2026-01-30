import type { Report, ReportsResponse } from "@/types/api";
import { mockReportsResponse } from "@/lib/api/mockData";

export const dynamic = "force-dynamic";

export async function GET() {
  await new Promise((r) => setTimeout(r, 300));
  const res: ReportsResponse = {
    ...mockReportsResponse,
    meta: { ...mockReportsResponse.meta, generatedAt: new Date().toISOString() },
  };
  return Response.json(res, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function POST(request: Request) {
  await new Promise((r) => setTimeout(r, 400));
  const body = (await request.json()) as { title?: string };
  const title = typeof body?.title === "string" && body.title.trim() ? body.title.trim() : "Yeni Rapor";
  const report: Report = {
    id: `report-${Date.now()}`,
    title,
    createdAt: new Date().toISOString(),
    status: "draft",
  };
  return Response.json(report, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
