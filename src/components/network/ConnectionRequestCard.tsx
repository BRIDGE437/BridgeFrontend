"use client";

import Link from "next/link";
import { Loader2 } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAcceptConnection, useRejectConnection } from "@/lib/hooks/useConnections";
import { ConnectionRequest } from "@/lib/types";
import { toast } from "sonner";

interface ConnectionRequestCardProps {
  request: ConnectionRequest;
}

export function ConnectionRequestCard({ request }: ConnectionRequestCardProps) {
  const acceptConnection = useAcceptConnection();
  const rejectConnection = useRejectConnection();

  function handleAccept() {
    acceptConnection.mutate(request.id, {
      onSuccess: () => toast.success("Bağlantı isteği kabul edildi!"),
      onError: () => toast.error("Bir hata oluştu."),
    });
  }

  function handleReject() {
    rejectConnection.mutate(request.id, {
      onSuccess: () => toast.info("Bağlantı isteği reddedildi."),
      onError: () => toast.error("Bir hata oluştu."),
    });
  }

  const isPending = acceptConnection.isPending || rejectConnection.isPending;

  return (
    <Card className="p-4">
      <div className="flex items-start gap-3">
        <Avatar name={request.name} size="md" userId={request.senderId} />
        <div className="flex-1 min-w-0">
          <Link
            href={`/profil/${request.senderId}`}
            className="font-semibold text-sm text-bridge-dark hover:underline"
          >
            {request.name}
          </Link>
          <p className="text-xs text-bridge-muted">{request.title}</p>
          {request.mutualConnections > 0 && (
            <p className="text-xs text-bridge-muted mt-0.5">
              {request.mutualConnections} ortak bağlantı
              {request.mutualNames.length > 0 &&
                `: ${request.mutualNames.join(", ")}`}
            </p>
          )}
          {request.message && (
            <p className="text-xs text-bridge-dark/70 mt-1.5 italic bg-bridge-cream/60 rounded-lg px-2.5 py-1.5">
              &ldquo;{request.message}&rdquo;
            </p>
          )}
        </div>
        <div className="flex flex-col items-end gap-2 shrink-0">
          <span className="text-xs text-bridge-muted">{request.timeAgo}</span>
          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={handleAccept}
              disabled={isPending}
            >
              {acceptConnection.isPending ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                "Kabul Et"
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReject}
              disabled={isPending}
            >
              Reddet
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
