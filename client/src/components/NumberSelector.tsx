import { EUROPEAN_ROULETTE_SEQUENCE } from "@shared/schema";
import { getNumberColor } from "@/lib/rouletteUtils";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NumberSelectorProps {
  selectedNumber: number | null;
  onSelect: (number: number) => void;
  label: string;
  className?: string;
}

export function NumberSelector({ selectedNumber, onSelect, label, className }: NumberSelectorProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <label className="text-base font-medium text-foreground">{label}</label>
      <div className="grid grid-cols-6 gap-2">
        {EUROPEAN_ROULETTE_SEQUENCE.map((num) => {
          const color = getNumberColor(num);
          const isSelected = selectedNumber === num;
          
          return (
            <Button
              key={num}
              size="icon"
              variant={isSelected ? "default" : "outline"}
              onClick={() => onSelect(num)}
              data-testid={`button-number-${num}`}
              className={cn(
                "min-h-11 min-w-11 font-mono text-base font-bold hover-elevate active-elevate-2 transition-all",
                !isSelected && color === "red" && "text-roulette-red border-roulette-red/20",
                !isSelected && color === "black" && "text-roulette-black border-roulette-black/20",
                !isSelected && color === "green" && "text-roulette-green border-roulette-green/20"
              )}
            >
              {num}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
