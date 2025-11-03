import { SpinData, CalibrationData, PredictionResult } from "@shared/schema";
import { getNumberAtSteps, getNeighbors } from "../client/src/lib/rouletteUtils";

export interface IStorage {
  saveCalibration(userId: string, data: CalibrationData): Promise<void>;
  getCalibration(userId: string): Promise<CalibrationData | undefined>;
  clearCalibration(userId: string): Promise<void>;
  calculatePrediction(
    startingNumber: number,
    direction: "left" | "right",
    averageSteps: number
  ): Promise<PredictionResult>;
}

export class MemStorage implements IStorage {
  private calibrations: Map<string, CalibrationData>;

  constructor() {
    this.calibrations = new Map();
  }

  async saveCalibration(userId: string, data: CalibrationData): Promise<void> {
    this.calibrations.set(userId, data);
  }

  async getCalibration(userId: string): Promise<CalibrationData | undefined> {
    return this.calibrations.get(userId);
  }

  async clearCalibration(userId: string): Promise<void> {
    this.calibrations.delete(userId);
  }

  async calculatePrediction(
    startingNumber: number,
    direction: "left" | "right",
    averageSteps: number
  ): Promise<PredictionResult> {
    const steps = Math.round(averageSteps);
    const predictedNumber = getNumberAtSteps(startingNumber, steps, direction);
    const neighbors = getNeighbors(predictedNumber, 3);

    return {
      predictedNumber,
      leftNeighbors: neighbors.left,
      rightNeighbors: neighbors.right,
    };
  }
}

export const storage = new MemStorage();
