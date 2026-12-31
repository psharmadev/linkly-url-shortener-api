
import express from "express";
import helmet from "helmet";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import urlRoutes from "./routes/url.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";
import urlController from "./controllers/url.controller.js";

const app = express();

// Security middleware
app.use(helmet());
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use(limiter);

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Linkly API is running",
    timestamp: new Date().toISOString(),
  });
});

// URL routes
app.use("/api/urls", urlRoutes);

// Redirect short URLs
app.get("/:code", urlController.redirectUrl);

// Error handling (must be registered last)
app.use(errorMiddleware);

export default app;
