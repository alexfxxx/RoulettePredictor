import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface DirectionSelectorProps {
  selectedDirection: "left" | "right" | null;
  onSelect: (direction: "left" | "right") => void;
  label: string;
  className?: string;
}

export function DirectionSelector({ selectedDirection, onSelect, label, className }: DirectionSelectorProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <label className="text-base font-medium text-foreground">{label}</label>
      <div className="grid grid-cols-2 gap-4">
        <Button
          size="lg"
          variant={selectedDirection === "left" ? "default" : "outline"}
          onClick={() => onSelect("left")}
          data-testid="button-direction-left"
          className="hover-elevate active-elevate-2 min-h-14 text-base font-medium uppercase transition-all"
        >
          <ArrowLeft className="mr-2 h-5 w-5" />
          Spin Left
        </Button>
        <Button
          size="lg"
          variant={selectedDirection === "right" ? "default" : "outline"}
          onClick={() => onSelect("right")}
          data-testid="button-direction-right"
          className="hover-elevate active-elevate-2 min-h-14 text-base font-medium uppercase transition-all"
        >
          <ArrowRight className="ml-2 h-5 w-5" />
          Spin Right
        </Button>
      </div>
    </div>
  );
}
