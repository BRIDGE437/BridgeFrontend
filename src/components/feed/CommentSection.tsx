"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, Trash2, Send } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { useAuth } from "@/lib/providers/AuthProvider";
import {
  useComments,
  useCreateComment,
  useDeleteComment,
} from "@/lib/hooks/useComments";
import { toast } from "sonner";

interface CommentSectionProps {
  postId: string;
}

function formatRelative(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "az önce";
  if (mins < 60) return `${mins} dk önce`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} sa önce`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} gün önce`;
  return new Date(iso).toLocaleDateString("tr-TR");
}

export function CommentSection({ postId }: CommentSectionProps) {
  const { user } = useAuth();
  const { data: comments = [], isLoading, isError } = useComments(postId);
  const createComment = useCreateComment();
  const deleteComment = useDeleteComment();
  const [text, setText] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || !user?.id) return;
    try {
      await createComment.mutateAsync({
        postId,
        userId: user.id,
        commentText: text.trim(),
      });
      setText("");
    } catch {
      toast.error("Yorum gönderilemedi.");
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteComment.mutateAsync({ id, postId });
    } catch {
      toast.error("Yorum silinemedi.");
    }
  }

  return (
    <div className="mt-3 pt-3 border-t border-gray-100 space-y-3">
      {isLoading && (
        <div className="flex items-center justify-center py-4 text-bridge-muted text-sm">
          <Loader2 className="w-4 h-4 animate-spin mr-2" />
          Yorumlar yükleniyor...
        </div>
      )}

      {isError && (
        <div className="text-sm text-red-500 text-center py-2">
          Yorumlar yüklenemedi.
        </div>
      )}

      {!isLoading && !isError && comments.length === 0 && (
        <div className="text-sm text-bridge-muted text-center py-2">
          Henüz yorum yok. İlk yorumu sen yaz!
        </div>
      )}

      {comments.map((c) => (
        <div key={c.id} className="flex gap-2.5">
          <Avatar
            name={c.author.name}
            src={c.author.profileImage}
            size="sm"
            userId={c.author.id}
          />
          <div className="flex-1 min-w-0">
            <div className="bg-bridge-cream rounded-xl px-3 py-2">
              <div className="flex items-center justify-between gap-2">
                <Link
                  href={`/profil/${c.author.id}`}
                  className="text-xs font-semibold text-bridge-dark hover:underline truncate"
                >
                  {c.author.name}
                </Link>
                {user?.id === c.userId && (
                  <button
                    type="button"
                    onClick={() => handleDelete(c.id)}
                    disabled={deleteComment.isPending}
                    className="text-bridge-muted hover:text-red-500 transition-colors disabled:opacity-50"
                    aria-label="Yorumu sil"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <p className="text-sm text-bridge-dark mt-0.5 break-words whitespace-pre-wrap">
                {c.commentText}
              </p>
            </div>
            <span className="text-[11px] text-bridge-muted mt-0.5 ml-1 block">
              {formatRelative(c.createdAt)}
            </span>
          </div>
        </div>
      ))}

      {user?.id && (
        <form onSubmit={handleSubmit} className="flex gap-2 pt-2">
          <Avatar name={user.username ?? "U"} size="sm" />
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Yorum yaz..."
            rows={1}
            className="flex-1 bg-bridge-cream rounded-xl px-3 py-2 text-sm text-bridge-dark placeholder:text-bridge-muted outline-none resize-none focus:ring-2 focus:ring-bridge-orange/20 transition-all"
          />
          <button
            type="submit"
            disabled={!text.trim() || createComment.isPending}
            className="self-end bg-bridge-orange hover:bg-bridge-orange/90 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-full p-2 transition-colors"
            aria-label="Yorum gönder"
          >
            {createComment.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </form>
      )}
    </div>
  );
}
