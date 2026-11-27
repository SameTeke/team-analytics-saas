import type { TeamMember, WorkspacePayload } from "@/types/api";

type DemoWorkspace = WorkspacePayload & { teamSize?: string; members?: TeamMember[] };

function key(email: string) {
  return "team-analytics:workspace:" + email.trim().toLowerCase();
}

export function readWorkspace(email: string): Partial<DemoWorkspace> {
  const raw = localStorage.getItem(key(email));
  try {
    return raw ? JSON.parse(raw) ?? {} : {};
  } catch {
    return {};
  }
}

export function saveWorkspace(email: string, changes: Partial<DemoWorkspace>) {
  localStorage.setItem(key(email), JSON.stringify({ ...readWorkspace(email), ...changes }));
}

export function clearWorkspace(email: string) {
  localStorage.removeItem(key(email));
}
