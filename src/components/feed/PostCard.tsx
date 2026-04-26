"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, MessageCircle, Share2 } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MatchBadge } from "@/components/shared/MatchBadge";
import { MatchReasonBox } from "@/components/feed/MatchReasonBox";
import { CommentSection } from "@/components/feed/CommentSection";
import { useLikePost } from "@/lib/hooks/usePosts";
import { useAuth } from "@/lib/providers/AuthProvider";
import { Post } from "@/lib/types";

function renderContent(text: string) {
  return text.split(/(#\S+)/g).map((part, i) =>
    part.startsWith("#") ? (
      <span key={i} className="text-bridge-orange font-medium">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const { user } = useAuth();
  const likePost = useLikePost();
  const [showComments, setShowComments] = useState(false);

  function handleLike() {
    if (!user?.id) return;
    likePost.mutate({ postId: post.id, userId: user.id });
  }

  return (
    <Card className="p-5">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar name={post.author.name} size="md" userId={post.author.id} />
          <div>
            <div className="flex items-center gap-2">
              <Link
                href={`/profil/${post.author.id}`}
                className="font-semibold text-sm text-bridge-dark hover:underline"
              >
                {post.author.name}
              </Link>
              {post.matchPercentage && (
                <MatchBadge percentage={post.matchPercentage} />
              )}
            </div>
            <p className="text-xs text-bridge-muted">
              {post.author.title} · {post.timeAgo}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mt-3 text-sm text-bridge-dark leading-relaxed">
        {renderContent(post.content)}
      </div>

      {/* Match Reasons */}
      {post.matchReasons && post.matchReasons.length > 0 && (
        <MatchReasonBox reasons={post.matchReasons} />
      )}

      {/* Image */}
      {post.image && (
        <div className="mt-3 rounded-xl overflow-hidden bg-gray-100">
          <img
            src={post.image}
            alt=""
            className="w-full max-h-96 object-cover"
          />
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-5">
          <button
            onClick={handleLike}
            className="flex items-center gap-1.5 text-sm text-bridge-muted hover:text-red-500 transition-colors"
          >
            <Heart className="w-4 h-4" />
            {post.likes}
          </button>
          <button
            onClick={() => setShowComments((v) => !v)}
            className={`flex items-center gap-1.5 text-sm transition-colors ${
              showComments
                ? "text-blue-500"
                : "text-bridge-muted hover:text-blue-500"
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            {post.comments}
          </button>
          <button className="flex items-center gap-1.5 text-sm text-bridge-muted hover:text-green-500 transition-colors">
            <Share2 className="w-4 h-4" />
            {post.shares}
          </button>
        </div>
        <Button variant="outline" size="sm">
          {post.action === "connect" ? "Bağlantı Kur" : "Mesaj Gönder"}
        </Button>
      </div>

      {showComments && <CommentSection postId={post.id} />}
    </Card>
  );
}
