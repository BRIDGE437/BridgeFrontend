"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Newspaper,
  Users,
  Sparkles,
  Building2,
  MessageSquare,
  LayoutGrid,
  LogOut,
} from "lucide-react";
import { NotificationDropdown } from "@/components/notifications/NotificationDropdown";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/providers/AuthProvider";
import { useCurrentUserProfile } from "@/lib/hooks/useProfile";

const tabs = [
  { label: "Akış", href: "/akis", icon: Newspaper },
  { label: "Ağım", href: "/agim", icon: Users },
  { label: "Eşleşme", href: "/eslesme", icon: Sparkles },
  { label: "Şirketler", href: "/sirketler", icon: Building2 },
  { label: "Mesajlar", href: "/mesajlar", icon: MessageSquare },
];

export function Navbar() {
  const pathname = usePathname();
  const { user: authUser, logout } = useAuth();
  const { data: profile } = useCurrentUserProfile();

  const displayName = profile
    ? `${profile.name} ${profile.surname}`.trim()
    : authUser?.username ?? "Kullanıcı";

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-[1280px] mx-auto px-8 flex items-center justify-between h-16">
        {/* Logo + Search */}
        <div className="flex items-center gap-4">
          <Link href="/akis" className="flex items-center gap-1.5 shrink-0">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-bridge-orange"
            >
              <circle cx="8" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
              <circle cx="16" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
              <line x1="11" y1="12" x2="13" y2="12" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="text-lg font-bold text-bridge-orange font-display tracking-wide">
              BRIDGE
            </span>
          </Link>

          <div className="flex items-center bg-bridge-cream rounded-full px-4 py-2">
            <svg
              className="w-4 h-4 text-bridge-muted mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <span className="text-sm text-bridge-muted">Ekosistemde ara...</span>
          </div>
        </div>

        {/* Centered Tabs */}
        <nav className="flex items-end gap-0.5">
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;
            const Icon = tab.icon;
            return (
              <Link
                key={tab.label}
                href={tab.href}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-0.5 px-5 py-2.5 min-w-[72px] transition-colors",
                  isActive
                    ? "text-bridge-orange"
                    : "text-bridge-muted hover:text-bridge-dark"
                )}
              >
                <Icon
                  className={cn(
                    "w-5 h-5 transition-all",
                    isActive && "stroke-[2.5]"
                  )}
                />
                <span className="text-[11px] font-medium">{tab.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-bridge-orange rounded-t-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right icons */}
        <div className="flex items-center gap-3">
          <NotificationDropdown />
          <button className="p-2 rounded-full hover:bg-bridge-cream transition-colors">
            <LayoutGrid className="w-5 h-5 text-bridge-dark" />
          </button>
          <Avatar name={displayName} size="sm" userId={authUser?.id ?? "1"} />
          <button
            onClick={logout}
            className="p-2 rounded-full hover:bg-red-50 transition-colors"
            title="Çıkış Yap"
          >
            <LogOut className="w-4 h-4 text-bridge-muted hover:text-red-500" />
          </button>
        </div>
      </div>
    </nav>
  );
}
