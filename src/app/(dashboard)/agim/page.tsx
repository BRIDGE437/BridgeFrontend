"use client";

import { ProfileSidebar } from "@/components/layout/ProfileSidebar";
import { NetworkStatsHeader } from "@/components/network/NetworkStatsHeader";
import { ConnectionRequestsSection } from "@/components/network/ConnectionRequestsSection";
import { MyConnectionsSection } from "@/components/network/MyConnectionsSection";
import { SuggestedConnections } from "@/components/feed/SuggestedConnections";
import { TrendingTopics } from "@/components/feed/TrendingTopics";
import {
  useMyConnections,
  usePendingRequests,
  useNetworkStats,
} from "@/lib/hooks/useConnections";
import { feedSuggestions } from "@/lib/data/suggestions";
import { trendingTopics } from "@/lib/data/trends";

export default function AgimPage() {
  const { data: connections = [], isLoading: connectionsLoading } =
    useMyConnections();
  const { data: requests = [], isLoading: requestsLoading } =
    usePendingRequests();
  const stats = useNetworkStats();

  const isLoading = connectionsLoading || requestsLoading;

  return (
    <div className="flex gap-6">
      {/* Left Sidebar */}
      <ProfileSidebar />

      {/* Center Content */}
      <div className="flex-1 min-w-0 space-y-6">
        {isLoading ? (
          <div className="bg-white rounded-2xl p-6 shadow-sm animate-pulse">
            <div className="flex justify-between">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-200" />
                  <div className="space-y-2">
                    <div className="w-16 h-6 bg-gray-200 rounded" />
                    <div className="w-24 h-3 bg-gray-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <NetworkStatsHeader stats={stats} />
        )}

        <ConnectionRequestsSection requests={requests} />
        <MyConnectionsSection connections={connections} />
      </div>

      {/* Right Sidebar */}
      <div className="w-[300px] shrink-0 space-y-4">
        <SuggestedConnections suggestions={feedSuggestions} />
        <TrendingTopics trends={trendingTopics} />
      </div>
    </div>
  );
}
