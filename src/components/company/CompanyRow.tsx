import { ChevronUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Company } from "@/lib/types";
import { cn } from "@/lib/utils";

interface CompanyRowProps {
  company: Company;
}

export function CompanyRow({ company }: CompanyRowProps) {
  return (
    <Card className="p-4 hover:shadow-md">
      <div className="flex items-center gap-4">
        {/* Logo */}
        <div
          className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shrink-0",
            company.logoBg
          )}
        >
          {company.logoIcon}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-sm text-bridge-dark">
            {company.name}
          </h4>
          <p className="text-xs text-bridge-muted mt-0.5 line-clamp-1">
            {company.description}
          </p>
          <div className="flex items-center gap-2 mt-2">
            {company.tags.map((tag, i) => (
              <Badge key={i} variant={tag.variant}>
                {tag.label}
              </Badge>
            ))}
          </div>
        </div>

        {/* Upvote */}
        <button className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl border border-gray-200 hover:border-bridge-orange hover:text-bridge-orange transition-colors group">
          <ChevronUp className="w-4 h-4 text-bridge-muted group-hover:text-bridge-orange" />
          <span className="text-sm font-bold text-bridge-dark group-hover:text-bridge-orange">
            {company.upvotes}
          </span>
        </button>
      </div>
    </Card>
  );
}
