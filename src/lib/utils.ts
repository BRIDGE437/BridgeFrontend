import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTimeAgo(isoDate: string): string {
  const now = new Date();
  const date = new Date(isoDate);
  const diffMs = now.getTime() - date.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);

  if (diffSeconds < 60) return "az önce";
  if (diffMinutes < 60) return `${diffMinutes} dakika önce`;
  if (diffHours < 24) return `${diffHours} saat önce`;
  if (diffDays < 7) return `${diffDays} gün önce`;
  if (diffWeeks < 4) return `${diffWeeks} hafta önce`;
  if (diffMonths < 12) return `${diffMonths} ay önce`;
  return date.toLocaleDateString("tr-TR");
}

export function formatMessageTime(isoDate: string): string {
  return new Date(isoDate).toLocaleTimeString("tr-TR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatMessageDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("tr-TR");
}

export function getRoleLabel(role: number): "founder" | "investor" | "talent" {
  const map: Record<number, "founder" | "investor" | "talent"> = {
    0: "founder",
    1: "investor",
    2: "talent",
  };
  return map[role] ?? "talent";
}

export function getConnectionRole(role: number): "entrepreneur" | "investor" | "professional" {
  const map: Record<number, "entrepreneur" | "investor" | "professional"> = {
    0: "entrepreneur",
    1: "investor",
    2: "professional",
  };
  return map[role] ?? "professional";
}

export function getFullName(name: string | null, surname: string | null): string {
  return [name, surname].filter(Boolean).join(" ").trim() || "Bilinmeyen Kullanıcı";
}
