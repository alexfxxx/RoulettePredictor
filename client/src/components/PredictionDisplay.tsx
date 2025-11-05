import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getNumberColor } from "@/lib/rouletteUtils";
import { cn } from "@/lib/utils";
import { RouletteWheelDisplay } from "./RouletteWheelDisplay";

interface PredictionDisplayProps {
  predictedNumber: number;
  leftNeighbors: number[];
  rightNeighbors: number[];
  onAdjustLeft?: () => void;
  onAdjustRight?: () => void;
}

export function PredictionDisplay({
  predictedNumber,
  leftNeighbors,
  rightNeighbors,
  onAdjustLeft,
  onAdjustRight,
}: PredictionDisplayProps) {
  const renderNumber = (num: number, size: "sm" | "lg" = "sm") => {
    const color = getNumberColor(num);
    
    return (
      <div
        className={cn(
          "flex items-center justify-center rounded-md font-mono font-bold border-2",
          size === "lg" ? "h-20 text-5xl px-6" : "h-14 text-2xl px-4",
          color === "red" && "text-roulette-red border-roulette-red/30 bg-roulette-red/5",
          color === "black" && "text-roulette-black border-roulette-black/30 bg-roulette-black/5",
          color === "green" && "text-roulette-green border-roulette-green/30 bg-roulette-green/5"
        )}
      >
        {num}
      </div>
    );
  };

  return (
    <Card className="p-6 shadow-lg" data-testid="card-prediction">
      <h3 className="text-lg font-medium text-center mb-6 text-foreground">
        Prediction Results
      </h3>

      {/* Roulette Wheel Visualization */}
      <div className="mb-8">
        <RouletteWheelDisplay
          predictedNumber={predictedNumber}
          leftNeighbors={leftNeighbors}
          rightNeighbors={rightNeighbors}
        />
      </div>

      <div className="space-y-6">
        {/* Predicted Number */}
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground uppercase tracking-wide text-center">
            Predicted Landing
          </p>
          <div data-testid="text-predicted-number">
            {renderNumber(predictedNumber, "lg")}
          </div>
        </div>

        {/* Left Neighbors */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              3 Numbers Left
            </p>
            {onAdjustLeft && (
              <Button
                size="sm"
                variant="outline"
                onClick={onAdjustLeft}
                data-testid="button-adjust-left"
                className="hover-elevate active-elevate-2"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Adjust
              </Button>
            )}
          </div>
          <div className="grid grid-cols-3 gap-2" data-testid="container-left-neighbors">
            {leftNeighbors.map((num, idx) => (
              <div key={`left-${idx}`}>{renderNumber(num)}</div>
            ))}
          </div>
        </div>

        {/* Right Neighbors */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              3 Numbers Right
            </p>
            {onAdjustRight && (
              <Button
                size="sm"
                variant="outline"
                onClick={onAdjustRight}
                data-testid="button-adjust-right"
                className="hover-elevate active-elevate-2"
              >
                Adjust
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            )}
          </div>
          <div className="grid grid-cols-3 gap-2" data-testid="container-right-neighbors">
            {rightNeighbors.map((num, idx) => (
              <div key={`right-${idx}`}>{renderNumber(num)}</div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
