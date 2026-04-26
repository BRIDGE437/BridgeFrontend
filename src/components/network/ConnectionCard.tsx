"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Connection } from "@/lib/types";

interface ConnectionCardProps {
  connection: Connection;
}

export function ConnectionCard({ connection }: ConnectionCardProps) {
  const router = useRouter();

  function handleSendMessage() {
    router.push(`/mesajlar?conversation=${connection.id}`);
  }

  return (
    <Card className="p-4 hover:shadow-md">
      <div className="flex items-center gap-3">
        <div className="relative">
          <Avatar name={connection.name} size="md" userId={connection.userId} />
          {connection.isOnline && (
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <Link href={`/profil/${connection.userId}`} className="font-semibold text-sm text-bridge-dark truncate block hover:underline">
            {connection.name}
          </Link>
          <p className="text-xs text-bridge-muted truncate">
            {connection.title}
          </p>
          <p className="text-[11px] text-bridge-muted/70 mt-0.5">
            {connection.isOnline ? (
              <span className="text-emerald-600 font-medium">Çevrimiçi</span>
            ) : (
              connection.lastActive
            )}
            {" · "}
            {connection.mutualConnections} ortak bağlantı
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={handleSendMessage}>
          Mesaj Gönder
        </Button>
      </div>
    </Card>
  );
}

