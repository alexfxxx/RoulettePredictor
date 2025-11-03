import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { NumberSelector } from "./NumberSelector";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Calculator, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function StepCalculator() {
  const [startingNumber, setStartingNumber] = useState<number | null>(null);
  const [landingNumber, setLandingNumber] = useState<number | null>(null);
  const [result, setResult] = useState<{
    leftSteps: number;
    rightSteps: number;
  } | null>(null);
  
  const { toast } = useToast();

  const calculateMutation = useMutation({
    mutationFn: async (params: { startingNumber: number; landingNumber: number }): Promise<{ leftSteps: number; rightSteps: number }> => {
      const response = await apiRequest("POST", "/api/calculate-steps", params);
      return response.json();
    },
    onSuccess: (data: { leftSteps: number; rightSteps: number }) => {
      setResult(data);
    },
    onError: (error: any) => {
      toast({
        title: "Calculation Failed",
        description: error.message || "Failed to calculate steps.",
        variant: "destructive",
      });
    },
  });

  const handleCalculate = () => {
    if (startingNumber === null || landingNumber === null) {
      toast({
        title: "Incomplete Data",
        description: "Please select both starting and landing numbers.",
        variant: "destructive",
      });
      return;
    }

    calculateMutation.mutate({ startingNumber, landingNumber });
  };

  const handleReset = () => {
    setStartingNumber(null);
    setLandingNumber(null);
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <Calculator className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-medium text-foreground">Step Calculator</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">
          Calculate the number of steps between two numbers on the wheel.
        </p>

        <div className="space-y-6">
          <NumberSelector
            selectedNumber={startingNumber}
            onSelect={setStartingNumber}
            label="Starting Number"
          />

          <NumberSelector
            selectedNumber={landingNumber}
            onSelect={setLandingNumber}
            label="Landing Number"
          />

          <div className="flex gap-4">
            <Button
              size="lg"
              onClick={handleCalculate}
              disabled={startingNumber === null || landingNumber === null || calculateMutation.isPending}
              data-testid="button-calculate-steps"
              className="flex-1 min-h-14 text-base font-medium uppercase hover-elevate active-elevate-2"
            >
              {calculateMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Calculating...
                </>
              ) : (
                "Calculate Steps"
              )}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleReset}
              data-testid="button-reset-calculator"
              className="min-h-14 px-6 hover-elevate active-elevate-2"
            >
              Reset
            </Button>
          </div>
        </div>
      </Card>

      {result && (
        <Card className="p-6 shadow-lg" data-testid="card-step-result">
          <h3 className="text-lg font-medium text-center mb-6 text-foreground">
            Step Count Results
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <Card className="p-4 bg-card">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">
                Left Direction
              </p>
              <p className="text-4xl font-bold font-mono text-foreground" data-testid="text-steps-left">
                {result.leftSteps}
              </p>
              <p className="text-xs text-muted-foreground mt-1">steps</p>
            </Card>

            <Card className="p-4 bg-card">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">
                Right Direction
              </p>
              <p className="text-4xl font-bold font-mono text-foreground" data-testid="text-steps-right">
                {result.rightSteps}
              </p>
              <p className="text-xs text-muted-foreground mt-1">steps</p>
            </Card>
          </div>
        </Card>
      )}
    </div>
  );
}
