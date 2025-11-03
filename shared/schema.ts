import { z } from "zod";

// European Roulette wheel sequence (37 numbers: 0-36)
export const EUROPEAN_ROULETTE_SEQUENCE = [
  0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10,
  5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26
];

// Spin data schema
export const spinDataSchema = z.object({
  startingNumber: z.number().min(0).max(36),
  direction: z.enum(["left", "right"]),
  landingNumber: z.number().min(0).max(36),
  steps: z.number().int(),
});

export type SpinData = z.infer<typeof spinDataSchema>;

// Calibration data schema - allows partial calibration
export const calibrationDataSchema = z.object({
  leftSpins: z.array(spinDataSchema).min(0).max(5),
  rightSpins: z.array(spinDataSchema).min(0).max(5),
  averageLeftSteps: z.number().nullable(),
  averageRightSteps: z.number().nullable(),
}).refine(
  (data) => data.leftSpins.length > 0 || data.rightSpins.length > 0,
  { message: "At least one direction must have spin data" }
);

export type CalibrationData = z.infer<typeof calibrationDataSchema>;

// Prediction result schema
export const predictionResultSchema = z.object({
  predictedNumber: z.number().min(0).max(36),
  leftNeighbors: z.array(z.number()).length(3),
  rightNeighbors: z.array(z.number()).length(3),
});

export type PredictionResult = z.infer<typeof predictionResultSchema>;

// Step calculation request
export const stepCalculationSchema = z.object({
  startingNumber: z.number().min(0).max(36),
  landingNumber: z.number().min(0).max(36),
  direction: z.enum(["left", "right"]).optional(),
});

export type StepCalculation = z.infer<typeof stepCalculationSchema>;
