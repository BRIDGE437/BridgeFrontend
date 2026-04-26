"use client";

import { useState } from "react";
import {
  MapPin,
  Pencil,
  UserPlus,
  UserCheck,
  MessageSquare,
  Eye,
  Users,
  Loader2,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserProfile } from "@/lib/types";
import { useAuth } from "@/lib/providers/AuthProvider";
import { useFollow, useUnfollow } from "@/lib/hooks/useFollows";
import { toast } from "sonner";

interface ProfileHeaderProps {
  profile: UserProfile;
  isOwn: boolean;
}

const roleLabels: Record<string, string> = {
  founder: "Girişimci",
  investor: "Yatırımcı",
  talent: "Yetenek",
};

export function ProfileHeader({ profile, isOwn }: ProfileHeaderProps) {
  const fullName = `${profile.name} ${profile.surname}`;
  const { user: authUser } = useAuth();
  const followMut = useFollow();
  const unfollowMut = useUnfollow();
  const [isFollowing, setIsFollowing] = useState(false);

  async function handleFollowToggle() {
    if (!authUser?.id) {
      toast.error("Takip etmek için giriş yapmalısın.");
      return;
    }
    try {
      if (isFollowing) {
        await unfollowMut.mutateAsync({
          followerId: authUser.id,
          followingId: profile.userId,
        });
        setIsFollowing(false);
        toast.success("Takipten çıkıldı.");
      } else {
        await followMut.mutateAsync({
          followerId: authUser.id,
          followingId: profile.userId,
        });
        setIsFollowing(true);
        toast.success(`${profile.name} takip ediliyor.`);
      }
    } catch {
      toast.error("İşlem başarısız oldu.");
    }
  }

  const followBusy = followMut.isPending || unfollowMut.isPending;

  return (
    <Card className="overflow-hidden">
      {/* Cover / Banner */}
      <div className="relative h-[200px] bg-gradient-to-br from-bridge-orange/20 via-bridge-orange/10 to-orange-200/5 overflow-hidden">
        {/* Geometric bridge pattern */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 800 200"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {/* Grid of connected nodes — evoking "bridge" / network */}
          <defs>
            <linearGradient id="nodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E8560A" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#E8560A" stopOpacity="0.03" />
            </linearGradient>
          </defs>
          {/* Connection lines */}
          <line x1="100" y1="60" x2="250" y2="100" stroke="#E8560A" strokeOpacity="0.06" strokeWidth="1.5" />
          <line x1="250" y1="100" x2="400" y2="50" stroke="#E8560A" strokeOpacity="0.06" strokeWidth="1.5" />
          <line x1="400" y1="50" x2="550" y2="120" stroke="#E8560A" strokeOpacity="0.06" strokeWidth="1.5" />
          <line x1="550" y1="120" x2="700" y2="70" stroke="#E8560A" strokeOpacity="0.06" strokeWidth="1.5" />
          <line x1="250" y1="100" x2="550" y2="120" stroke="#E8560A" strokeOpacity="0.04" strokeWidth="1" />
          <line x1="100" y1="60" x2="400" y2="50" stroke="#E8560A" strokeOpacity="0.03" strokeWidth="1" />
          <line x1="400" y1="50" x2="700" y2="70" stroke="#E8560A" strokeOpacity="0.04" strokeWidth="1" />
          {/* Nodes */}
          <circle cx="100" cy="60" r="6" fill="url(#nodeGrad)" stroke="#E8560A" strokeOpacity="0.1" strokeWidth="1.5" />
          <circle cx="250" cy="100" r="8" fill="url(#nodeGrad)" stroke="#E8560A" strokeOpacity="0.1" strokeWidth="1.5" />
          <circle cx="400" cy="50" r="10" fill="url(#nodeGrad)" stroke="#E8560A" strokeOpacity="0.12" strokeWidth="2" />
          <circle cx="550" cy="120" r="7" fill="url(#nodeGrad)" stroke="#E8560A" strokeOpacity="0.1" strokeWidth="1.5" />
          <circle cx="700" cy="70" r="5" fill="url(#nodeGrad)" stroke="#E8560A" strokeOpacity="0.08" strokeWidth="1" />
          {/* Diamond accents */}
          <rect x="145" y="140" width="12" height="12" rx="2" transform="rotate(45 151 146)" fill="#E8560A" fillOpacity="0.04" />
          <rect x="480" y="30" width="10" height="10" rx="2" transform="rotate(45 485 35)" fill="#E8560A" fillOpacity="0.05" />
          <rect x="620" y="150" width="14" height="14" rx="2" transform="rotate(45 627 157)" fill="#E8560A" fillOpacity="0.04" />
          {/* Larger decorative circles */}
          <circle cx="680" cy="30" r="40" fill="#E8560A" fillOpacity="0.03" />
          <circle cx="50" cy="160" r="50" fill="#E8560A" fillOpacity="0.025" />
        </svg>

        {/* Radial glow */}
        <div className="absolute -bottom-10 left-20 w-[300px] h-[200px] bg-bridge-orange/8 rounded-full blur-[80px]" />
        <div className="absolute -top-10 right-20 w-[200px] h-[150px] bg-orange-300/6 rounded-full blur-[60px]" />
      </div>

      {/* Profile info */}
      <div className="px-6 pb-6">
        {/* Avatar row */}
        <div className="flex items-end justify-between -mt-[60px] relative z-10 mb-4">
          <Avatar
            name={fullName}
            src={profile.profileImage}
            size="2xl"
            className="ring-4 ring-white shadow-lg"
          />

          {/* Action buttons */}
          <div className="flex items-center gap-2 pb-1">
            {isOwn ? (
              <Button variant="outline" size="sm">
                <Pencil className="w-3.5 h-3.5" />
                Profili Düzenle
              </Button>
            ) : (
              <>
                <Button variant="primary" size="sm">
                  <UserPlus className="w-3.5 h-3.5" />
                  Bağlan
                </Button>
                <Button
                  variant={isFollowing ? "outline" : "primary"}
                  size="sm"
                  onClick={handleFollowToggle}
                  disabled={followBusy}
                >
                  {followBusy ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : isFollowing ? (
                    <UserCheck className="w-3.5 h-3.5" />
                  ) : (
                    <UserPlus className="w-3.5 h-3.5" />
                  )}
                  {isFollowing ? "Takip Ediliyor" : "Takip Et"}
                </Button>
                <Button variant="outline" size="sm">
                  <MessageSquare className="w-3.5 h-3.5" />
                  Mesaj Gönder
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Name + Role */}
        <div className="flex items-center gap-2.5 mb-1">
          <h1 className="text-xl font-bold text-bridge-dark font-display tracking-tight">
            {fullName}
          </h1>
          <span className="inline-flex items-center rounded-full bg-bridge-orange/10 px-3 py-0.5 text-xs font-semibold text-bridge-orange">
            {roleLabels[profile.role] ?? profile.role}
          </span>
        </div>

        {/* Title */}
        <p className="text-sm text-bridge-muted mb-2">{profile.title}</p>

        {/* Location */}
        {profile.location && (
          <div className="flex items-center gap-1.5 text-sm text-bridge-muted mb-3">
            <MapPin className="w-3.5 h-3.5" />
            {profile.location}
          </div>
        )}

        {/* Intent badges */}
        {profile.intents.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {profile.intents.map((intent) => (
              <span
                key={intent}
                className="inline-flex items-center gap-1.5 rounded-full bg-bridge-cream px-3 py-1.5 text-xs font-medium text-bridge-dark"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-bridge-orange" />
                {intent}
              </span>
            ))}
          </div>
        )}

        {/* Stats row */}
        <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-sm">
            <Users className="w-4 h-4 text-bridge-orange" />
            <span className="font-semibold text-bridge-dark">
              {profile.connections.toLocaleString("tr-TR")}
            </span>
            <span className="text-bridge-muted">bağlantı</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm">
            <Eye className="w-4 h-4 text-bridge-muted" />
            <span className="font-semibold text-bridge-dark">
              {profile.profileViews.toLocaleString("tr-TR")}
            </span>
            <span className="text-bridge-muted">görüntülenme</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
