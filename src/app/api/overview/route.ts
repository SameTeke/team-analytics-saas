import { mockOverviewResponse } from "@/lib/api/mockData";

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return Response.json(mockOverviewResponse);
}
