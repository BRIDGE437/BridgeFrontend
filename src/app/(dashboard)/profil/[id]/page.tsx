"use client";

import { useParams } from "next/navigation";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { ProfileAbout } from "@/components/profile/ProfileAbout";
import { ProfileActivity } from "@/components/profile/ProfileActivity";
import { ProfileExperience } from "@/components/profile/ProfileExperience";
import { ProfileConnections } from "@/components/profile/ProfileConnections";
import { SuggestedConnections } from "@/components/feed/SuggestedConnections";
import { useProfile } from "@/lib/hooks/useProfile";
import { usePostsByUserId } from "@/lib/hooks/usePosts";
import { useConnectionsForUser } from "@/lib/hooks/useConnections";
import { useAuth } from "@/lib/providers/AuthProvider";
import { feedSuggestions } from "@/lib/data/suggestions";

export default function ProfilePage() {
  const params = useParams();
  const id = params.id as string;
  const { user: authUser } = useAuth();

  const { data: profile, isLoading: profileLoading } = useProfile(id);
  const { data: postsData } = usePostsByUserId(id);
  const { data: connections = [] } = useConnectionsForUser(id);

  const isOwn = authUser?.id === id;
  const userPosts = postsData?.posts ?? [];

  if (profileLoading) {
    return (
      <div className="flex gap-6">
        <div className="flex-1 space-y-4">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden animate-pulse">
            <div className="h-32 bg-gray-200" />
            <div className="p-6">
              <div className="w-20 h-20 rounded-full bg-gray-200 -mt-16 mb-4" />
              <div className="w-48 h-6 bg-gray-200 rounded mb-2" />
              <div className="w-64 h-4 bg-gray-200 rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h2 className="text-xl font-bold text-bridge-dark font-display">
            Profil Bulunamadı
          </h2>
          <p className="text-sm text-bridge-muted mt-2">
            Bu kullanıcı profili mevcut değil.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-6">
      {/* Main column */}
      <div className="flex-1 space-y-4">
        <ProfileHeader profile={profile} isOwn={isOwn} />
        <ProfileAbout
          bio={profile.bio}
          linkedInUrl={profile.linkedInUrl}
          gitHubUrl={profile.gitHubUrl}
          websiteUrl={profile.websiteUrl}
        />
        <ProfileActivity posts={userPosts} />
        <ProfileExperience />
        <ProfileConnections
          connections={connections}
          totalCount={profile.connections}
        />
      </div>

      {/* Right sidebar - only for others' profiles */}
      {!isOwn && (
        <aside className="w-[300px] shrink-0 space-y-4">
          <SuggestedConnections suggestions={feedSuggestions} />
        </aside>
      )}
    </div>
  );
}
