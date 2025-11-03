import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { NumberSelector } from "./NumberSelector";
import { DirectionSelector } from "./DirectionSelector";
import { calculateSteps } from "@/lib/rouletteUtils";
import { SpinData } from "@shared/schema";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CalibrationFormProps {
  onComplete: (leftSpins: SpinData[], rightSpins: SpinData[]) => void;
  initialLeftSpins?: SpinData[];
  initialRightSpins?: SpinData[];
  isSaving?: boolean;
}

export function CalibrationForm({ onComplete, initialLeftSpins = [], initialRightSpins = [], isSaving = false }: CalibrationFormProps) {
  const [leftSpins, setLeftSpins] = useState<SpinData[]>(initialLeftSpins);
  const [rightSpins, setRightSpins] = useState<SpinData[]>(initialRightSpins);
  
  const [startingNumber, setStartingNumber] = useState<number | null>(null);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);
  const [landingNumber, setLandingNumber] = useState<number | null>(null);
  
  const { toast } = useToast();

  const currentDirection = leftSpins.length < 5 ? "left" : "right";
  const totalSpins = leftSpins.length + rightSpins.length;
  const progress = (totalSpins / 10) * 100;

  const handleAddSpin = () => {
    if (startingNumber === null || direction === null || landingNumber === null) {
      toast({
        title: "Incomplete Data",
        description: "Please select all fields before adding spin data.",
        variant: "destructive",
      });
      return;
    }

    const steps = calculateSteps(startingNumber, landingNumber, direction);
    const spinData: SpinData = { startingNumber, direction, landingNumber, steps };

    if (direction === "left" && leftSpins.length < 5) {
      const newLeftSpins = [...leftSpins, spinData];
      setLeftSpins(newLeftSpins);
    } else if (direction === "right" && rightSpins.length < 5) {
      const newRightSpins = [...rightSpins, spinData];
      setRightSpins(newRightSpins);
    } else {
      toast({
        title: "Direction Full",
        description: `Already collected 5 spins for ${direction} direction.`,
        variant: "destructive",
      });
      return;
    }

    setStartingNumber(null);
    setDirection(null);
    setLandingNumber(null);
    
    toast({
      title: "Spin Recorded",
      description: `${direction === "left" ? "Left" : "Right"} spin #${direction === "left" ? leftSpins.length + 1 : rightSpins.length + 1} added successfully.`,
    });
  };

  const canSubmit = startingNumber !== null && direction !== null && landingNumber !== null;

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-xl font-medium text-foreground mb-2">Data Collection</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Collect 5 spins for each direction to calibrate the prediction system.
        </p>

        <div className="space-y-2 mb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-mono font-medium text-foreground">{totalSpins}/10 spins</span>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-calibration" />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="p-4 bg-card" data-testid="card-left-progress">
            <div className="flex items-center gap-2 mb-2">
              <div className="text-sm font-medium text-muted-foreground">Left Spins</div>
              {leftSpins.length === 5 && <CheckCircle2 className="h-4 w-4 text-primary" />}
            </div>
            <div className="text-2xl font-bold font-mono text-foreground">
              {leftSpins.length}/5
            </div>
          </Card>

          <Card className="p-4 bg-card" data-testid="card-right-progress">
            <div className="flex items-center gap-2 mb-2">
              <div className="text-sm font-medium text-muted-foreground">Right Spins</div>
              {rightSpins.length === 5 && <CheckCircle2 className="h-4 w-4 text-primary" />}
            </div>
            <div className="text-2xl font-bold font-mono text-foreground">
              {rightSpins.length}/5
            </div>
          </Card>
        </div>

        {totalSpins < 10 && (
          <div className="bg-muted/30 border border-border rounded-md p-4 mb-6">
            <p className="text-sm font-medium text-foreground">
              Currently collecting: <span className="text-primary font-bold uppercase">{currentDirection}</span> direction
            </p>
          </div>
        )}
      </Card>

      {totalSpins < 10 && (
        <Card className="p-6 space-y-6">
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

          <NumberSelector
            selectedNumber={landingNumber}
            onSelect={setLandingNumber}
            label="Landing Number (X)"
          />

          <Button
            size="lg"
            onClick={handleAddSpin}
            disabled={!canSubmit}
            data-testid="button-add-spin"
            className="w-full min-h-14 text-base font-medium uppercase hover-elevate active-elevate-2"
          >
            Add Spin Data
          </Button>
        </Card>
      )}

      {(leftSpins.length === 5 || rightSpins.length === 5) && !isSaving && (
        <Card className="p-6">
          <div className="space-y-4">
            <div className="text-center">
              <CheckCircle2 className="h-10 w-10 text-primary mx-auto mb-3" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                {totalSpins === 10 ? "Calibration Complete!" : 
                 leftSpins.length === 5 && rightSpins.length < 5 ? "Left Direction Complete!" : 
                 "Right Direction Complete!"}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {totalSpins === 10 
                  ? "All data collected. Save to enable prediction mode."
                  : leftSpins.length === 5 && rightSpins.length < 5 
                    ? "You can save now or continue with right direction spins."
                    : "You can save now or both directions are complete."}
              </p>
            </div>
            <Button
              size="lg"
              onClick={() => onComplete(leftSpins, rightSpins)}
              disabled={isSaving}
              data-testid="button-save-calibration"
              className="w-full min-h-14 text-base font-medium uppercase hover-elevate active-elevate-2"
            >
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Calibration"
              )}
            </Button>
          </div>
        </Card>
      )}

      {isSaving && (
        <Card className="p-6">
          <div className="text-center space-y-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
            <p className="text-muted-foreground">Saving calibration data...</p>
          </div>
        </Card>
      )}
    </div>
  );
}
