import { Card } from "@/components/ui/card";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ResultsHeaderProps {
  averageLeftSteps: number | null;
  averageRightSteps: number | null;
}

export function ResultsHeader({ averageLeftSteps, averageRightSteps }: ResultsHeaderProps) {
  const hasResults = averageLeftSteps !== null || averageRightSteps !== null;

  if (!hasResults) {
    return null;
  }

  return (
    <div className="sticky top-0 z-50 bg-background border-b border-border shadow-md">
      <div className="max-w-lg mx-auto px-4 py-4">
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 shadow-md" data-testid="card-result-left">
            <div className="flex items-center gap-2 mb-2">
              <ArrowLeft className="h-5 w-5 text-primary" />
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                Spin Left
              </h3>
            </div>
            <p className="text-4xl font-bold font-mono text-foreground" data-testid="text-avg-left">
              {averageLeftSteps !== null ? averageLeftSteps.toFixed(1) : "—"}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Avg. Steps</p>
          </Card>

          <Card className="p-4 shadow-md" data-testid="card-result-right">
            <div className="flex items-center gap-2 mb-2">
              <ArrowRight className="h-5 w-5 text-primary" />
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                Spin Right
              </h3>
            </div>
            <p className="text-4xl font-bold font-mono text-foreground" data-testid="text-avg-right">
              {averageRightSteps !== null ? averageRightSteps.toFixed(1) : "—"}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Avg. Steps</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
