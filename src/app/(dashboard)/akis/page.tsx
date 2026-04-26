"use client";

import { ProfileSidebar } from "@/components/layout/ProfileSidebar";
import { NewPostForm } from "@/components/feed/NewPostForm";
import { PostCard } from "@/components/feed/PostCard";
import { SuggestedConnections } from "@/components/feed/SuggestedConnections";
import { TrendingTopics } from "@/components/feed/TrendingTopics";
import { usePosts } from "@/lib/hooks/usePosts";
import { feedSuggestions } from "@/lib/data/suggestions";
import { trendingTopics } from "@/lib/data/trends";

export default function AkisPage() {
  const { data, isLoading, error } = usePosts();
  const posts = data?.posts ?? [];

  return (
    <div className="flex gap-6">
      {/* Left Sidebar */}
      <ProfileSidebar />

      {/* Center Feed */}
      <div className="flex-1 min-w-0 space-y-4">
        <NewPostForm />

        {isLoading && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-5 shadow-sm animate-pulse"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200" />
                  <div className="space-y-2">
                    <div className="w-32 h-4 bg-gray-200 rounded" />
                    <div className="w-48 h-3 bg-gray-200 rounded" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-3 bg-gray-200 rounded" />
                  <div className="w-3/4 h-3 bg-gray-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
            <p className="text-bridge-muted">
              Gönderiler yüklenirken bir hata oluştu.
            </p>
          </div>
        )}

        {!isLoading && !error && posts.length === 0 && (
          <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
            <p className="text-bridge-muted">
              Henüz paylaşım yok. İlk gönderiyi sen paylaş!
            </p>
          </div>
        )}

        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {/* Right Sidebar */}
      <div className="w-[300px] shrink-0 space-y-4">
        <SuggestedConnections suggestions={feedSuggestions} />
        <TrendingTopics trends={trendingTopics} />
      </div>
    </div>
  );
}
