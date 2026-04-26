"use client";

import { cn } from "@/lib/utils";

const tabs = ["Today's Best", "New Arrivals", "Most Matched"];

interface CompanyTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function CompanyTabs({ activeTab, onTabChange }: CompanyTabsProps) {
  return (
    <div className="flex items-center gap-2">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium transition-all border",
            activeTab === tab
              ? "bg-white border-gray-200 text-bridge-dark shadow-sm"
              : "bg-transparent border-gray-200 text-bridge-muted hover:text-bridge-dark hover:border-gray-300"
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
