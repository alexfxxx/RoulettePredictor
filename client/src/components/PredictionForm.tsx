import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { NumberSelector } from "./NumberSelector";
import { DirectionSelector } from "./DirectionSelector";
import { PredictionDisplay } from "./PredictionDisplay";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { PredictionResult } from "@shared/schema";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PredictionFormProps {
  averageLeftSteps: number;
  averageRightSteps: number;
}

export function PredictionForm({ averageLeftSteps, averageRightSteps }: PredictionFormProps) {
  const [startingNumber, setStartingNumber] = useState<number | null>(null);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [manualAdjustment, setManualAdjustment] = useState(0);
  
  const { toast } = useToast();

  const predictionMutation = useMutation({
    mutationFn: async (params: { startingNumber: number; direction: "left" | "right"; averageSteps: number }): Promise<PredictionResult> => {
      const response = await apiRequest("POST", "/api/prediction", params);
      return response.json();
    },
    onSuccess: (data: PredictionResult) => {
      setPrediction(data);
      const avgSteps = direction === "left" ? averageLeftSteps : averageRightSteps;
      const adjustedSteps = Math.round(avgSteps) + manualAdjustment;
      toast({
        title: "Prediction Generated",
        description: `Based on ${direction} spin with ${adjustedSteps} steps.`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Prediction Failed",
        description: error.message || "Failed to generate prediction.",
        variant: "destructive",
      });
    },
  });

  const handlePredict = () => {
    if (startingNumber === null || direction === null) {
      toast({
        title: "Incomplete Data",
        description: "Please select starting number and direction.",
        variant: "destructive",
      });
      return;
    }

    const avgSteps = direction === "left" ? averageLeftSteps : averageRightSteps;
    const adjustedSteps = avgSteps + manualAdjustment;
    
    predictionMutation.mutate({
      startingNumber,
      direction,
      averageSteps: adjustedSteps,
    });
  };

  const handlePredictWithAdjustment = (adjustment: number) => {
    if (startingNumber === null || direction === null) return;

    const avgSteps = direction === "left" ? averageLeftSteps : averageRightSteps;
    const adjustedSteps = avgSteps + adjustment;
    
    predictionMutation.mutate({
      startingNumber,
      direction,
      averageSteps: adjustedSteps,
    });
  };

  const handleAdjustLeft = () => {
    const newAdjustment = manualAdjustment - 1;
    setManualAdjustment(newAdjustment);
    handlePredictWithAdjustment(newAdjustment);
  };

  const handleAdjustRight = () => {
    const newAdjustment = manualAdjustment + 1;
    setManualAdjustment(newAdjustment);
    handlePredictWithAdjustment(newAdjustment);
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 space-y-6">
        <div>
          <h2 className="text-xl font-medium text-foreground mb-2">Make Prediction</h2>
          <p className="text-sm text-muted-foreground">
            Enter the dealer's starting position and spin direction.
          </p>
        </div>

        <NumberSelector
          selectedNumber={startingNumber}
          onSelect={setStartingNumber}
          label="Dealer Starting Number (Y)"
        />

        <DirectionSelector
          selectedDirection={direction}
          onSelect={setDirection}
          label="Spin Direction"
        />

        {manualAdjustment !== 0 && (
          <div className="bg-muted/30 border border-border rounded-md p-4">
            <p className="text-sm font-medium text-foreground">
              Manual Adjustment: <span className="font-mono text-primary">{manualAdjustment > 0 ? "+" : ""}{manualAdjustment}</span> steps
            </p>
          </div>
        )}

        <Button
          size="lg"
          onClick={handlePredict}
          disabled={startingNumber === null || direction === null || predictionMutation.isPending}
          data-testid="button-predict"
          className="w-full min-h-14 text-base font-medium uppercase hover-elevate active-elevate-2"
        >
          {predictionMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Calculating...
            </>
          ) : (
            "Calculate Prediction"
          )}
        </Button>
      </Card>

      {prediction && (
        <PredictionDisplay
          predictedNumber={prediction.predictedNumber}
          leftNeighbors={prediction.leftNeighbors}
          rightNeighbors={prediction.rightNeighbors}
          onAdjustLeft={handleAdjustLeft}
          onAdjustRight={handleAdjustRight}
        />
      )}
    </div>
  );
}
