"use client";

import Link from "next/link";
import {
  User,
  Users,
  Calendar,
  FolderOpen,
  Bookmark,
  Settings,
  HelpCircle,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Profilim", icon: User, href: "/profil/1", isActive: false },
  { label: "Bağlantılar", icon: Users, href: "#", isActive: false },
  { label: "Etkinlikler", icon: Calendar, href: "#", isActive: true },
  { label: "Gruplar", icon: FolderOpen, href: "#", isActive: false },
  { label: "Kaydedilenler", icon: Bookmark, href: "#", isActive: false },
  { label: "Ayarlar", icon: Settings, href: "#", isActive: false },
  { label: "Yardım", icon: HelpCircle, href: "#", isActive: false },
];

export function MatchSidebar() {
  return (
    <aside className="w-[240px] shrink-0">
      <Card className="p-5">
        {/* Profile */}
        <div className="flex flex-col items-center text-center mb-4">
          <Avatar name="Kullanıcı Adı" size="xl" userId="1" />
          <h3 className="mt-3 font-bold text-bridge-dark">Kullanıcı Adı</h3>
          <p className="text-sm text-bridge-muted">Growth Hacker</p>
        </div>

        {/* Premium CTA */}
        <Button variant="premium" size="default" className="mb-6">
          Premium&apos;a Geç
        </Button>

        {/* Navigation */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const content = (
              <>
                <Icon className="w-4 h-4" />
                {item.label}
              </>
            );
            const classes = cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
              item.isActive
                ? "bg-bridge-orange/10 text-bridge-orange"
                : "text-bridge-dark hover:bg-bridge-cream"
            );

            return item.href !== "#" ? (
              <Link key={item.label} href={item.href} className={classes}>
                {content}
              </Link>
            ) : (
              <button key={item.label} className={classes}>
                {content}
              </button>
            );
          })}
        </nav>
      </Card>
    </aside>
  );
}
