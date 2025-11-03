import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { CalibrationForm } from "@/components/CalibrationForm";
import { PredictionForm } from "@/components/PredictionForm";
import { StepCalculator } from "@/components/StepCalculator";
import { ResultsHeader } from "@/components/ResultsHeader";
import { RotateCcw, Loader2 } from "lucide-react";
import { SpinData, CalibrationData } from "@shared/schema";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

const USER_ID = "default";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"calibrate" | "predict" | "calculator">("calibrate");
  const { toast } = useToast();

  // Fetch calibration data
  const { data: calibrationData, isLoading, isError, error } = useQuery<CalibrationData>({
    queryKey: ["/api/calibration", USER_ID],
    queryFn: async () => {
      try {
        const response = await fetch(`/api/calibration/${USER_ID}`);
        if (response.status === 404) {
          // No calibration data yet - this is expected for new users
          return null as any;
        }
        if (!response.ok) {
          throw new Error("Failed to fetch calibration data");
        }
        return response.json();
      } catch (err) {
        // If API is unavailable, try loading from localStorage
        const savedData = localStorage.getItem("roulette-calibration");
        if (savedData) {
          return JSON.parse(savedData);
        }
        throw err;
      }
    },
    retry: false,
  });

  // Save calibration mutation
  const saveCalibrationMutation = useMutation({
    mutationFn: async (data: CalibrationData) => {
      return await apiRequest("POST", "/api/calibration", { ...data, userId: USER_ID });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/calibration", USER_ID] });
      toast({
        title: "Calibration Saved!",
        description: "You can now make predictions in the Predict tab.",
      });
      setActiveTab("predict");
    },
    onError: (error: any) => {
      toast({
        title: "Save Failed",
        description: error.message || "Failed to save calibration data.",
        variant: "destructive",
      });
    },
  });

  // Delete calibration mutation
  const deleteCalibrationMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("DELETE", `/api/calibration/${USER_ID}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/calibration", USER_ID] });
      setActiveTab("calibrate");
      toast({
        title: "Reset Complete",
        description: "All calibration data has been cleared.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Reset Failed",
        description: error.message || "Failed to reset calibration data.",
        variant: "destructive",
      });
    },
  });

  // Show error toast if query failed and no localStorage fallback
  useEffect(() => {
    if (isError && !calibrationData) {
      const savedData = localStorage.getItem("roulette-calibration");
      if (!savedData) {
        toast({
          title: "Connection Issue",
          description: "Could not load saved data. Your progress will be saved locally.",
          variant: "destructive",
        });
      }
    }
  }, [isError, calibrationData, toast]);

  useEffect(() => {
    if (calibrationData) {
      localStorage.setItem("roulette-calibration", JSON.stringify(calibrationData));
      if (calibrationData.leftSpins?.length === 5 && calibrationData.rightSpins?.length === 5) {
        setActiveTab("predict");
      }
    }
  }, [calibrationData]);

  const handleCalibrationComplete = (newLeftSpins: SpinData[], newRightSpins: SpinData[]) => {
    const avgLeft = newLeftSpins.length > 0
      ? newLeftSpins.reduce((sum, spin) => sum + spin.steps, 0) / newLeftSpins.length
      : null;
    const avgRight = newRightSpins.length > 0
      ? newRightSpins.reduce((sum, spin) => sum + spin.steps, 0) / newRightSpins.length
      : null;

    const data: CalibrationData = {
      leftSpins: newLeftSpins,
      rightSpins: newRightSpins,
      averageLeftSteps: avgLeft,
      averageRightSteps: avgRight,
    };

    saveCalibrationMutation.mutate(data);
  };

  const handleReset = () => {
    localStorage.removeItem("roulette-calibration");
    deleteCalibrationMutation.mutate();
  };

  const leftSpins = calibrationData?.leftSpins || [];
  const rightSpins = calibrationData?.rightSpins || [];
  const averageLeftSteps = calibrationData?.averageLeftSteps ?? null;
  const averageRightSteps = calibrationData?.averageRightSteps ?? null;
  const isCalibrated = (leftSpins.length > 0 || rightSpins.length > 0) && (averageLeftSteps !== null || averageRightSteps !== null);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground">Loading calibration data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <ResultsHeader
        averageLeftSteps={averageLeftSteps}
        averageRightSteps={averageRightSteps}
      />

      <div className="max-w-lg mx-auto px-4 py-6 pb-24">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Roulette Tracker</h1>
            <p className="text-sm text-muted-foreground mt-1">European Wheel Pattern Analyzer</p>
          </div>
          
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                data-testid="button-reset-all"
                className="hover-elevate active-elevate-2"
              >
                <RotateCcw className="h-5 w-5" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Reset Calibration?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will clear all collected spin data and calibration results. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel data-testid="button-cancel-reset">Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleReset} data-testid="button-confirm-reset">
                  Reset All Data
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger
              value="calibrate"
              data-testid="tab-calibrate"
              className="text-sm font-medium uppercase"
            >
              Calibrate
            </TabsTrigger>
            <TabsTrigger
              value="predict"
              data-testid="tab-predict"
              disabled={!isCalibrated}
              className="text-sm font-medium uppercase"
            >
              Predict
            </TabsTrigger>
            <TabsTrigger
              value="calculator"
              data-testid="tab-calculator"
              className="text-sm font-medium uppercase"
            >
              Calculator
            </TabsTrigger>
          </TabsList>

          <TabsContent value="calibrate" className="space-y-6">
            <CalibrationForm
              onComplete={handleCalibrationComplete}
              initialLeftSpins={leftSpins}
              initialRightSpins={rightSpins}
              isSaving={saveCalibrationMutation.isPending}
            />
          </TabsContent>

          <TabsContent value="predict" className="space-y-6">
            {isCalibrated ? (
              <PredictionForm
                averageLeftSteps={averageLeftSteps ?? 0}
                averageRightSteps={averageRightSteps ?? 0}
              />
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                Please complete calibration first.
              </div>
            )}
          </TabsContent>

          <TabsContent value="calculator" className="space-y-6">
            <StepCalculator />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
