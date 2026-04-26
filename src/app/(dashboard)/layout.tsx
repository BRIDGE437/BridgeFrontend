"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { NotificationToast } from "@/components/notifications/NotificationToast";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isMessagesPage = pathname === "/mesajlar";

  return (
    <AuthGuard>
      <div className="min-h-screen bg-bridge-cream">
        <Navbar />
        <NotificationToast />
        <main
          className={
            isMessagesPage ? "" : "max-w-[1280px] mx-auto px-8 py-6"
          }
        >
          {children}
        </main>
      </div>
    </AuthGuard>
  );
}
