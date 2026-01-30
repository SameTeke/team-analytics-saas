import type { ProfilePayload } from "@/types/api";

export const dynamic = "force-dynamic";

const defaultProfile: ProfilePayload = {
  fullName: "Maya Lin",
  title: "Operations Lead",
  timezone: "Europe/Istanbul",
};

export async function GET() {
  await new Promise((r) => setTimeout(r, 200));
  return Response.json(defaultProfile, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
