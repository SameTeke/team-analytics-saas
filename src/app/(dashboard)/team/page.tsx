"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import FeatureGate from "@/components/ui/FeatureGate";
import Skeleton from "@/components/ui/Skeleton";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/ToastProvider";
import { fetchJson } from "@/lib/api/fetchJson";
import type { TeamMember, TeamMemberRole, TeamResponse } from "@/types/api";

const roleOptions: TeamMemberRole[] = [
  "Owner",
  "Admin",
  "Member",
  "Viewer",
];

export default function TeamPage() {
  const { isPro } = useAuth();
  const { addToast } = useToast();
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [removeTarget, setRemoveTarget] = useState<TeamMember | null>(null);
  const [isRemoving, setIsRemoving] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const loadTeam = async () => {
      try {
        const payload = await fetchJson<TeamResponse>("/api/team", {
          signal: controller.signal,
        });
        setMembers(payload.data.members);
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          setMembers([]);
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadTeam();

    return () => controller.abort();
  }, []);

  const hasMembers = members.length > 0;
  const memberCountLabel = useMemo(
    () => `${members.length} member${members.length === 1 ? "" : "s"}`,
    [members.length]
  );

  const updateRole = (id: string, nextRole: TeamMemberRole) => {
    setUpdatingId(id);
    setTimeout(() => {
      setMembers((prev) => {
        const updatedMember = prev.find((member) => member.id === id);
        addToast({
          title: "Role updated",
          description: `${updatedMember?.name ?? "Member"} is now ${nextRole}.`,
          variant: "success",
        });
        return prev.map((member) =>
          member.id === id ? { ...member, role: nextRole } : member
        );
      });
      setUpdatingId(null);
    }, 600);
  };

  const confirmRemove = () => {
    if (!removeTarget) {
      return;
    }
    setIsRemoving(true);
    setTimeout(() => {
      setMembers((prev) => prev.filter((member) => member.id !== removeTarget.id));
      addToast({
        title: "Member removed",
        description: `${removeTarget.name} no longer has access.`,
        variant: "info",
      });
      setRemoveTarget(null);
      setIsRemoving(false);
    }, 700);
  };

  return (
    <section className="space-y-8">
      <header className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
          Team management
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-white">
          Manage your team
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Review team roles, adjust permissions, and remove access when needed.
          This is a mock flow with simulated updates.
        </p>
        <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
          <span>{memberCountLabel}</span>
          <span className="h-1 w-1 rounded-full bg-slate-600" />
          <span>Workspace: Acme Enterprise</span>
        </div>
      </header>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Members</h2>
          <div className="flex items-center gap-2">
            {!isPro ? (
              <Link
                href="/billing"
                className="text-xs font-semibold text-indigo-300 hover:text-indigo-200"
              >
                Upgrade for invites
              </Link>
            ) : null}
            <button
              type="button"
              disabled={!isPro}
              className="rounded-lg border border-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Invite members
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="mt-6 space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={`member-skeleton-${index}`}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/40 px-4 py-3"
              >
                <div>
                  <Skeleton className="h-3 w-32" />
                  <Skeleton className="mt-2 h-3 w-40" />
                </div>
                <Skeleton className="h-8 w-24" />
              </div>
            ))}
          </div>
        ) : !hasMembers ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-6 text-sm text-slate-400">
            No team members yet. Invite teammates to collaborate and assign
            roles.
          </div>
        ) : (
          <FeatureGate
            isLocked={!isPro}
            title="Role management"
            description="Upgrade to Pro to edit roles and remove access across your team."
          >
            <div className="mt-6 space-y-3">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950/40 px-4 py-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-100">
                      {member.name}
                    </p>
                    <p className="text-xs text-slate-500">{member.email}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Status: {member.status === "active" ? "Active" : "Invited"}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="text-xs text-slate-500">
                      {updatingId === member.id ? "Updating..." : "Role"}
                    </div>
                    <select
                      value={member.role}
                      onChange={(event) =>
                        updateRole(
                          member.id,
                          event.target.value as TeamMemberRole
                        )
                      }
                      disabled={!isPro}
                      className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none disabled:opacity-60"
                    >
                      {roleOptions.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setRemoveTarget(member)}
                      disabled={!isPro}
                      className="rounded-lg border border-rose-500/40 px-3 py-2 text-sm text-rose-300 transition hover:bg-rose-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </FeatureGate>
        )}
      </div>

      {removeTarget ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-6">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-white">
              Remove team member
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Remove {removeTarget.name} from this workspace? They will lose
              access immediately.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setRemoveTarget(null)}
                className="rounded-lg border border-slate-800 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800"
                disabled={isRemoving}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmRemove}
                disabled={isRemoving}
                className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isRemoving ? "Removing..." : "Confirm remove"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
