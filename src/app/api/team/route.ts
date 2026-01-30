import { mockTeamResponse } from "@/lib/api/mockData";

export const dynamic = "force-dynamic";

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return Response.json(mockTeamResponse, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
