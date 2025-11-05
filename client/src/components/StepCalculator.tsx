import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Calculator, Loader2, RotateCcw, RotateCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export function StepCalculator() {
  const [startingNumber, setStartingNumber] = useState<number | null>(null);
  const [landingNumber, setLandingNumber] = useState<number | null>(null);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);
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
    if (startingNumber === null || landingNumber === null || direction === null) {
      toast({
        title: "Incomplete Data",
        description: "Please select starting number, landing number, and direction.",
        variant: "destructive",
      });
      return;
    }

    calculateMutation.mutate({ startingNumber, landingNumber });
  };

  const handleReset = () => {
    setStartingNumber(null);
    setLandingNumber(null);
    setDirection(null);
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
          <div className="space-y-2">
            <Label htmlFor="calc-starting-number" className="text-sm font-medium">
              Starting Number
            </Label>
            <Input
              id="calc-starting-number"
              type="number"
              min="0"
              max="36"
              placeholder="Enter 0-36"
              value={startingNumber ?? ""}
              onChange={(e) => {
                const val = e.target.value;
                if (val === "") {
                  setStartingNumber(null);
                } else {
                  const num = parseInt(val);
                  if (num >= 0 && num <= 36) {
                    setStartingNumber(num);
                  }
                }
              }}
              data-testid="input-calc-starting"
              className="text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="calc-landing-number" className="text-sm font-medium">
              Landing Number
            </Label>
            <Input
              id="calc-landing-number"
              type="number"
              min="0"
              max="36"
              placeholder="Enter 0-36"
              value={landingNumber ?? ""}
              onChange={(e) => {
                const val = e.target.value;
                if (val === "") {
                  setLandingNumber(null);
                } else {
                  const num = parseInt(val);
                  if (num >= 0 && num <= 36) {
                    setLandingNumber(num);
                  }
                }
              }}
              data-testid="input-calc-landing"
              className="text-base"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Spin Direction</Label>
            <div className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant={direction === "left" ? "default" : "outline"}
                onClick={() => setDirection("left")}
                data-testid="button-calc-direction-left"
                className={cn(
                  "min-h-12 text-base font-medium hover-elevate active-elevate-2",
                  direction === "left" && "toggle-elevate toggle-elevated"
                )}
              >
                <RotateCcw className="mr-2 h-5 w-5" />
                Spin Left
              </Button>
              <Button
                type="button"
                variant={direction === "right" ? "default" : "outline"}
                onClick={() => setDirection("right")}
                data-testid="button-calc-direction-right"
                className={cn(
                  "min-h-12 text-base font-medium hover-elevate active-elevate-2",
                  direction === "right" && "toggle-elevate toggle-elevated"
                )}
              >
                <RotateCw className="mr-2 h-5 w-5" />
                Spin Right
              </Button>
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              size="lg"
              onClick={handleCalculate}
              disabled={startingNumber === null || landingNumber === null || direction === null || calculateMutation.isPending}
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

      {result && direction && (
        <Card className="p-6 shadow-lg" data-testid="card-step-result">
          <h3 className="text-lg font-medium text-center mb-6 text-foreground">
            Step Count Result
          </h3>

          <div className="flex justify-center">
            <Card className="p-6 bg-card min-w-[200px]">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2 text-center">
                {direction === "left" ? "Left" : "Right"} Direction
              </p>
              <p className="text-5xl font-bold font-mono text-foreground text-center" data-testid={`text-steps-${direction}`}>
                {direction === "left" ? result.leftSteps : result.rightSteps}
              </p>
              <p className="text-sm text-muted-foreground mt-2 text-center">steps</p>
            </Card>
          </div>
        </Card>
      )}
    </div>
  );
}
