import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Sample tourist places API as requested
  app.get("/api/places", (req, res) => {
    const samplePlaces = [
      { id: 1, name: "Eiffel Tower", location: "Paris, France", type: "Historical" },
      { id: 2, name: "Grand Canyon", location: "Arizona, USA", type: "Nature" },
      { id: 3, name: "Kyoto Temples", location: "Kyoto, Japan", type: "Historical" },
      { id: 4, name: "Bali Beaches", location: "Bali, Indonesia", type: "Adventure" },
    ];
    res.json(samplePlaces);
  });

  // The user requested a POST /generate-itinerary on the backend.
  // However, guidelines strongly suggest calling Gemini from the frontend.
  // I will implement a placeholder or proxy if needed, but I'll primarily 
  // handle AI logic on the frontend to follow platform security guidelines.
  app.post("/api/generate-itinerary", (req, res) => {
    // This is a placeholder for the backend logic.
    // In this environment, we prefer frontend Gemini calls.
    res.status(501).json({ error: "Please use the frontend Gemini integration for itinerary generation." });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
