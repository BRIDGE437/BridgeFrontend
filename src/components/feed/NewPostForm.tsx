"use client";

import { useRef, useState } from "react";
import { ImageIcon, BarChart3, Loader2, X } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/providers/AuthProvider";
import { useCurrentUserProfile } from "@/lib/hooks/useProfile";
import { useCreatePost } from "@/lib/hooks/usePosts";
import { uploadFile } from "@/lib/api/files.api";
import { toast } from "sonner";

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

export function NewPostForm() {
  const { user: authUser } = useAuth();
  const { data: profile } = useCurrentUserProfile();
  const createPost = useCreatePost();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [content, setContent] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const displayName = profile
    ? `${profile.name} ${profile.surname}`.trim()
    : authUser?.username ?? "Kullanıcı";

  function clearSelectedFile() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Lütfen bir görsel dosyası seçin.");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      toast.error("Görsel 10MB'dan büyük olamaz.");
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setIsExpanded(true);
  }

  async function handleSubmit() {
    if (!content.trim() || !authUser?.id) return;

    try {
      let imageUrl: string | undefined;
      if (selectedFile) {
        setUploading(true);
        const uploaded = await uploadFile(selectedFile, "PostImage");
        imageUrl = uploaded.url;
      }
      await createPost.mutateAsync({
        userId: authUser.id,
        content: content.trim(),
        imageUrl,
      });
      setContent("");
      setIsExpanded(false);
      clearSelectedFile();
      toast.success("Post paylaşıldı!");
    } catch {
      toast.error("Post paylaşılırken bir hata oluştu.");
    } finally {
      setUploading(false);
    }
  }

  const busy = uploading || createPost.isPending;

  return (
    <Card className="p-4">
      <div className="flex items-start gap-3">
        <Avatar name={displayName} size="md" userId={authUser?.id ?? "1"} />
        {isExpanded ? (
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Ekosisteme ne paylaşmak istersin?"
            className="flex-1 bg-bridge-cream rounded-xl px-4 py-2.5 text-sm text-bridge-dark placeholder:text-bridge-muted outline-none resize-none min-h-[80px] focus:ring-2 focus:ring-bridge-orange/20 transition-all"
            autoFocus
          />
        ) : (
          <button
            onClick={() => setIsExpanded(true)}
            className="flex-1 bg-bridge-cream rounded-full px-4 py-2.5 text-sm text-bridge-muted text-left cursor-text"
          >
            Ekosisteme ne paylaşmak istersin?
          </button>
        )}
      </div>

      {previewUrl && (
        <div className="mt-3 relative inline-block">
          <img
            src={previewUrl}
            alt="Seçilen görsel önizlemesi"
            className="max-h-64 rounded-xl border border-gray-200 object-cover"
          />
          <button
            type="button"
            onClick={clearSelectedFile}
            className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 text-white rounded-full p-1 transition-colors"
            aria-label="Görseli kaldır"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={busy}
            className="flex items-center gap-1.5 text-sm text-bridge-muted hover:text-bridge-dark transition-colors disabled:opacity-50"
          >
            <ImageIcon className="w-4 h-4" />
            Görsel
          </button>
          <button
            type="button"
            disabled
            title="Yakında"
            className="flex items-center gap-1.5 text-sm text-bridge-muted/50 cursor-not-allowed"
          >
            <BarChart3 className="w-4 h-4" />
            Anket
          </button>
        </div>
        <Button
          variant="primary"
          size="sm"
          onClick={handleSubmit}
          disabled={!content.trim() || busy}
        >
          {busy ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            "Paylaş"
          )}
        </Button>
      </div>
    </Card>
  );
}
