import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import ocrRouter from "./routes/ocr";
import prescriptionRouter from "./routes/prescription"; // Add prescription routes

// Import parser if needed in this file (optional, usually used in ocr.ts)
import { parseMedicines } from "./helpers/parser";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Routes
  app.use("/api/ocr", ocrRouter);                 // OCR + save prescription
  app.use("/api/prescription", prescriptionRouter); // Fetch prescription(s)
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });
  app.get("/api/demo", handleDemo);

  return app;
}

// If you want to run directly from this file:
if (require.main === module) {
  const app = createServer();
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}
