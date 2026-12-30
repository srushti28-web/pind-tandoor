import express from "express";
import cors from "cors";
import helmet from "helmet";
import { existsSync } from "node:fs";
import path from "node:path";
import { branchRoutes } from "./routes/branchRoutes.js";
import { menuRoutes } from "./routes/menuRoutes.js";
import { orderRoutes } from "./routes/orderRoutes.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { connectDB } from "./config/db.js";

const allowedOrigins = (process.env.CORS_ORIGIN ?? "http://localhost:5173")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const app = express();
app.set("trust proxy", 1);
app.use(helmet({ contentSecurityPolicy: { directives: { imgSrc: ["'self'", "data:", "https:"], frameSrc: ["https://www.google.com", "https://maps.google.com"] } } }));
app.use(cors({
  origin(origin, cb) {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    return cb(null, false);
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
}));
app.use(express.json({ limit: "20kb" }));

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database connection failed:", error.message);

    res.status(503).json({
      success: false,
      message: "Database temporarily unavailable"
    });
  }
});

app.use("/api/branches", branchRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api", notFound);

const dist = path.resolve(import.meta.dirname, "../../client/dist");
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.use((req, res, next) => req.method === "GET" ? res.sendFile(path.join(dist, "index.html")) : next());
}
app.use(errorHandler);
export default app;
