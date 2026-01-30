import type { WorkspacePayload } from "@/types/api";

export const dynamic = "force-dynamic";

const defaultWorkspace: WorkspacePayload = {
  name: "Acme Enterprise",
  region: "tr-turkey",
};

export async function GET() {
  await new Promise((r) => setTimeout(r, 200));
  return Response.json(defaultWorkspace, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
