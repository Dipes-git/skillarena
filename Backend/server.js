import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/authRoutes.js";
import profileRoutes from "./src/routes/profileRoutes.js";
import categoryRoutes from "./src/routes/categoryRoutes.js";
import challengeRoutes from "./src/routes/challengeRoutes.js";
import submissionRoutes from "./src/routes/submissionRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDb.js";
import { UPLOADS_ROOT } from "./src/config/path.js";
import { validateAuthConfiguration } from "./src/utils/token.js";
import pool from "./src/config/db.js";

for (const sub of ["avatars", "submissions", "briefs"]) {
  fs.mkdirSync(path.join(UPLOADS_ROOT, sub), { recursive: true });
}

const app = express();
const PORT = Number(process.env.PORT) || 8000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

const ALLOWED_ORIGINS = [
  CLIENT_URL,
  "http://localhost:5173",
  "http://localhost:5174",
];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || ALLOWED_ORIGINS.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use(logger);
app.use(
  "/uploads/avatars",
  express.static(path.join(UPLOADS_ROOT, "avatars"), { maxAge: "7d" }),
);
app.use(
  "/uploads/submissions",
  express.static(path.join(UPLOADS_ROOT, "submissions"), { maxAge: "7d" }),
);

app.get("/", (req, res) => {
  res.send("SkillArena backend is running");
});

app.get("/api/health", async (req, res) => {
  const dbCheck = await pool.query("SELECT NOW() AS server_time");
  res.json({
    status: "ok",
    message: "Server is healthy",
    database: "connected",
    server_time: dbCheck.rows[0].server_time,
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "SkillArena",
    version: "1.4.0",
    sprint: 5,
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/users", userRoutes);
app.use("/api", challengeRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    validateAuthConfiguration();
    await initDb();
    app.listen(PORT, () => {
      console.log(`SkillArena server started on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    await pool.end();
    process.exitCode = 1;
  }
}

start();
