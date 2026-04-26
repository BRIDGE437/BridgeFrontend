"use client";

import { SlidersHorizontal } from "lucide-react";
import { MatchSidebar } from "@/components/layout/MatchSidebar";
import { MatchGrid } from "@/components/match/MatchGrid";
import { SuggestedConnections } from "@/components/feed/SuggestedConnections";
import { DayTrends } from "@/components/match/DayTrends";
import { matches } from "@/lib/data/matches";
import { matchSuggestions } from "@/lib/data/suggestions";
import { dayTrends } from "@/lib/data/trends";

export default function EslesmePage() {
  return (
    <div className="flex gap-6">
      {/* Left Sidebar */}
      <MatchSidebar />

      {/* Center Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-2xl font-bold text-bridge-dark font-display">
            Sizin İçin Eşleşmeler
          </h1>
          <button className="p-2 rounded-full hover:bg-white transition-colors">
            <SlidersHorizontal className="w-5 h-5 text-bridge-muted" />
          </button>
        </div>
        <p className="text-sm text-bridge-muted mb-6">
          Algoritmamız bugün için 12 yeni potansiyel ortak buldu.
        </p>
        <MatchGrid matches={matches} />
      </div>

      {/* Right Sidebar */}
      <div className="w-[300px] shrink-0 space-y-4">
        <SuggestedConnections suggestions={matchSuggestions} />
        <DayTrends trends={dayTrends} />
      </div>
    </div>
  );
}
