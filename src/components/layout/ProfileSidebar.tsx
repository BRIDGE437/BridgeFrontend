"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { StatItem } from "@/components/shared/StatItem";
import { GroupAvatar } from "@/components/shared/GroupAvatar";
import { useAuth } from "@/lib/providers/AuthProvider";
import { useCurrentUserProfile } from "@/lib/hooks/useProfile";
import { groups } from "@/lib/data/groups";

export function ProfileSidebar() {
  const { user: authUser } = useAuth();
  const { data: profile, isLoading } = useCurrentUserProfile();

  const displayName = profile
    ? `${profile.name} ${profile.surname}`.trim()
    : authUser?.username ?? "Kullanıcı";
  const displayTitle = profile?.title ?? "";
  const connections = profile?.connections ?? 0;
  const profileViews = profile?.profileViews ?? 0;

  return (
    <aside className="w-[240px] shrink-0 space-y-4">
      {/* Profile Card */}
      <Card className="p-5">
        <div className="flex flex-col items-center text-center">
          {isLoading ? (
            <div className="w-16 h-16 rounded-full bg-gray-200 animate-pulse" />
          ) : (
            <Avatar name={displayName} size="xl" showRing />
          )}
          <h3 className="mt-3 font-bold text-bridge-dark">
            {isLoading ? (
              <span className="inline-block w-24 h-4 bg-gray-200 animate-pulse rounded" />
            ) : (
              displayName
            )}
          </h3>
          <p className="text-sm text-bridge-muted">
            {isLoading ? (
              <span className="inline-block w-32 h-3 bg-gray-200 animate-pulse rounded mt-1" />
            ) : (
              displayTitle
            )}
          </p>

          <div className="flex gap-6 mt-4 w-full justify-center">
            <StatItem label="Bağlantılar" value={connections} />
            <StatItem label="Profil Görüntülenme" value={profileViews} />
          </div>

          <Link
            href={`/profil/${authUser?.id ?? "1"}`}
            className="mt-4 text-sm text-bridge-orange font-semibold hover:underline inline-block"
          >
            Profilimi Görüntüle
          </Link>
        </div>
      </Card>

      {/* Groups */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-bold text-bridge-dark uppercase tracking-wide">
            Gruplarım
          </h4>
          <button className="text-xs text-bridge-orange font-semibold hover:underline">
            Tümü
          </button>
        </div>
        <div className="space-y-3">
          {groups.map((group) => (
            <div key={group.id} className="flex items-center gap-3">
              <GroupAvatar initials={group.initials} color={group.color} />
              <span className="text-sm text-bridge-dark">{group.name}</span>
            </div>
          ))}
        </div>
        <button className="mt-4 w-full text-sm text-bridge-orange font-semibold hover:underline">
          + Grup Oluştur
        </button>
      </Card>
    </aside>
  );
}
