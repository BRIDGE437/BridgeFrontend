"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ConnectionCard } from "@/components/network/ConnectionCard";
import { Connection, ConnectionRole } from "@/lib/types";
import { cn } from "@/lib/utils";

const filters = [
  { key: "all" as const, label: "Tümü" },
  { key: "entrepreneur" as const, label: "Girişimciler" },
  { key: "investor" as const, label: "Yatırımcılar" },
  { key: "professional" as const, label: "Profesyoneller" },
];

interface MyConnectionsSectionProps {
  connections: Connection[];
}

export function MyConnectionsSection({
  connections,
}: MyConnectionsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | ConnectionRole>(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const filteredConnections = connections.filter((conn) => {
    const matchesRole =
      activeFilter === "all" || conn.role === activeFilter;
    const matchesSearch =
      searchQuery === "" ||
      conn.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conn.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRole && matchesSearch;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-bridge-dark font-display">
          Bağlantılarım
        </h2>
        <Input
          icon={<Search className="w-4 h-4" />}
          placeholder="Bağlantılarda ara..."
          className="w-64"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-2 mb-4">
        {filters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => setActiveFilter(filter.key)}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-all",
              activeFilter === filter.key
                ? "bg-bridge-orange text-white shadow-sm"
                : "bg-white text-bridge-muted hover:text-bridge-dark border border-gray-200"
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Connection list */}
      <div className="space-y-3">
        {filteredConnections.map((conn) => (
          <ConnectionCard key={conn.id} connection={conn} />
        ))}
        {filteredConnections.length === 0 && (
          <div className="text-center py-8 text-bridge-muted text-sm">
            Sonuç bulunamadı.
          </div>
        )}
      </div>
    </div>
  );
}
