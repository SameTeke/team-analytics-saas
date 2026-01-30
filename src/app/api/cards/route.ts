import type { Card, CardsResponse } from "@/types/api";
import { mockCardsResponse } from "@/lib/api/mockData";

export const dynamic = "force-dynamic";

export async function GET() {
  await new Promise((r) => setTimeout(r, 300));
  const res: CardsResponse = {
    ...mockCardsResponse,
    meta: { ...mockCardsResponse.meta, generatedAt: new Date().toISOString() },
  };
  return Response.json(res, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function POST(request: Request) {
  await new Promise((r) => setTimeout(r, 400));
  const body = (await request.json()) as { title?: string; description?: string };
  const now = new Date().toISOString();
  const card: Card = {
    id: `card-${Date.now()}`,
    title: typeof body?.title === "string" && body.title.trim() ? body.title.trim() : "Yeni Kart",
    description: typeof body?.description === "string" ? body.description : "",
    updatedAt: now,
  };
  return Response.json(card, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function PATCH(request: Request) {
  await new Promise((r) => setTimeout(r, 400));
  const body = (await request.json()) as { id: string; title?: string; description?: string };
  const now = new Date().toISOString();
  const card: Card = {
    id: body?.id ?? `card-${Date.now()}`,
    title: typeof body?.title === "string" ? body.title : "Kart",
    description: typeof body?.description === "string" ? body.description : "",
    updatedAt: now,
  };
  return Response.json(card, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
