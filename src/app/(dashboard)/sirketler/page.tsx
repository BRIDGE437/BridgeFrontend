"use client";

import { useState } from "react";
import { ProfileSidebar } from "@/components/layout/ProfileSidebar";
import { CompanyTabs } from "@/components/company/CompanyTabs";
import { CompanyRow } from "@/components/company/CompanyRow";
import { TrendPanel } from "@/components/company/TrendPanel";
import { SuggestedConnections } from "@/components/feed/SuggestedConnections";
import { companies } from "@/lib/data/companies";
import { companySuggestions } from "@/lib/data/suggestions";
import { ecoTrends } from "@/lib/data/trends";

export default function SirketlerPage() {
  const [activeTab, setActiveTab] = useState("Today's Best");

  return (
    <div className="flex gap-6">
      {/* Left Sidebar */}
      <ProfileSidebar />

      {/* Center Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-bridge-dark font-display">
            Girişimler
          </h1>
          <CompanyTabs activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
        <div className="space-y-3">
          {companies.map((company) => (
            <CompanyRow key={company.id} company={company} />
          ))}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-[300px] shrink-0 space-y-4">
        <TrendPanel trends={ecoTrends} />
        <SuggestedConnections suggestions={companySuggestions} />
      </div>
    </div>
  );
}
