import { Briefcase } from "lucide-react";
import { Card } from "@/components/ui/card";

export function ProfileExperience() {
  return (
    <Card className="p-6">
      <h3 className="text-base font-bold text-bridge-dark font-display mb-4">
        Deneyim
      </h3>
      <div className="flex flex-col items-center py-6 text-center">
        <Briefcase className="w-10 h-10 text-bridge-muted/30 mb-3" />
        <p className="text-sm text-bridge-muted">
          Yakında burada deneyim bilgileri görünecek
        </p>
      </div>
    </Card>
  );
}
