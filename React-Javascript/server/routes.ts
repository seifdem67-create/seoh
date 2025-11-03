import type { Express } from "express";
import { createServer, type Server } from "http";
import passport from "passport";
import { storage } from "./storage";
import { analyzePsychologicalState, analyzeImageWithText } from "./ai";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/auth/google", 
    passport.authenticate("google", { scope: ["profile", "email"] })
  );

  app.get("/api/auth/google/callback",
    passport.authenticate("google", { failureRedirect: "/" }),
    (req, res) => {
      res.redirect("/");
    }
  );

  app.get("/api/auth/logout", (req, res) => {
    req.logout((err) => {
      if (err) {
        return res.status(500).json({ error: "Logout failed" });
      }
      res.redirect("/");
    });
  });

  app.get("/api/auth/user", (req, res) => {
    if (req.isAuthenticated()) {
      res.json(req.user);
    } else {
      res.status(401).json({ error: "Not authenticated" });
    }
  });

  app.get("/api/health-data", async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ error: "Not authenticated" });
    }
    
    const user = req.user as any;
    const healthData = await storage.getLatestHealthData(user.id);
    
    if (!healthData) {
      const sampleData = await storage.createHealthData({
        userId: user.id,
        heartRate: 72,
        steps: 8420,
        sleepHours: "7.5",
        emotionState: "calm",
        stressLevel: 3,
      });
      return res.json(sampleData);
    }
    
    res.json(healthData);
  });

  app.post("/api/health-data", async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ error: "Not authenticated" });
    }
    
    const user = req.user as any;
    const { heartRate, steps, sleepHours, emotionState, stressLevel } = req.body;
    
    const healthData = await storage.createHealthData({
      userId: user.id,
      heartRate,
      steps,
      sleepHours,
      emotionState,
      stressLevel,
    });
    
    res.json(healthData);
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;

      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Messages array is required" });
      }

      const response = await analyzePsychologicalState(messages);
      res.json({ response });
    } catch (error: any) {
      console.error("Chat API error:", error);
      res.status(500).json({ error: error.message || "Failed to process chat request" });
    }
  });

  app.post("/api/chat/analyze-image", async (req, res) => {
    try {
      const { imageUrl, message } = req.body;

      if (!imageUrl || !message) {
        return res.status(400).json({ error: "Image URL and message are required" });
      }

      const response = await analyzeImageWithText(imageUrl, message);
      res.json({ response });
    } catch (error: any) {
      console.error("Image analysis API error:", error);
      res.status(500).json({ error: error.message || "Failed to analyze image" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
