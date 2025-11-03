import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { calibrationDataSchema, stepCalculationSchema } from "@shared/schema";
import { calculateSteps } from "../client/src/lib/rouletteUtils";

export async function registerRoutes(app: Express): Promise<Server> {
  // Save calibration data
  app.post("/api/calibration", async (req, res) => {
    try {
      const data = calibrationDataSchema.parse(req.body);
      const userId = req.body.userId || "default"; // Simple user identification
      
      await storage.saveCalibration(userId, data);
      
      res.json({ success: true, message: "Calibration saved successfully" });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Get calibration data
  app.get("/api/calibration/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const data = await storage.getCalibration(userId || "default");
      
      if (!data) {
        return res.status(404).json({ error: "No calibration data found" });
      }
      
      res.json(data);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Clear calibration data
  app.delete("/api/calibration/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      await storage.clearCalibration(userId || "default");
      
      res.json({ success: true, message: "Calibration cleared successfully" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Calculate prediction
  app.post("/api/prediction", async (req, res) => {
    try {
      const { startingNumber, direction, averageSteps } = req.body;
      
      if (typeof startingNumber !== "number" || !["left", "right"].includes(direction) || typeof averageSteps !== "number") {
        return res.status(400).json({ error: "Invalid parameters" });
      }
      
      const prediction = await storage.calculatePrediction(startingNumber, direction, averageSteps);
      
      res.json(prediction);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Calculate steps between two numbers
  app.post("/api/calculate-steps", async (req, res) => {
    try {
      const data = stepCalculationSchema.parse(req.body);
      
      const leftSteps = calculateSteps(data.startingNumber, data.landingNumber, "left");
      const rightSteps = calculateSteps(data.startingNumber, data.landingNumber, "right");
      
      res.json({ leftSteps, rightSteps });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
