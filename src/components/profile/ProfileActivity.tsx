import { FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PostCard } from "@/components/feed/PostCard";
import { Post } from "@/lib/types";

interface ProfileActivityProps {
  posts: Post[];
}

export function ProfileActivity({ posts }: ProfileActivityProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-bridge-dark font-display">
          Son Paylaşımlar
        </h3>
        {posts.length > 3 && (
          <button className="text-xs text-bridge-orange font-semibold hover:underline">
            Tümünü Gör
          </button>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="flex flex-col items-center py-8 text-center">
          <FileText className="w-10 h-10 text-bridge-muted/30 mb-3" />
          <p className="text-sm text-bridge-muted">Henüz paylaşım yok</p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.slice(0, 3).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </Card>
  );
}
