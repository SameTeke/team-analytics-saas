import { mockInvoicesResponse } from "@/lib/api/mockData";

export const dynamic = "force-dynamic";

export async function GET() {
  await new Promise((r) => setTimeout(r, 300));
  return Response.json(mockInvoicesResponse, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
