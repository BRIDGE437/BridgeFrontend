import type { Metadata } from "next";
import { Toaster } from "sonner";
import { QueryProvider } from "@/lib/providers/QueryProvider";
import { AuthProvider } from "@/lib/providers/AuthProvider";
import { SignalRProvider } from "@/lib/providers/SignalRProvider";
import { PresenceProvider } from "@/lib/providers/PresenceProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "BRIDGE - Startup Ekosistemi",
  description: "Startup ekosistemi için yapay zeka destekli eşleşme platformu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <QueryProvider>
          <AuthProvider>
            <SignalRProvider>
              <PresenceProvider>
                {children}
                <Toaster position="bottom-right" richColors />
              </PresenceProvider>
            </SignalRProvider>
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
