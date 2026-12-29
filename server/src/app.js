import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { ZodError } from "zod";
import auth from "./modules/auth/auth.routes.js";
import ai from "./modules/ai/ai.routes.js";
import tasks from "./modules/tasks/tasks.routes.js";
import goals from "./modules/goals/goals.routes.js";
import journal from "./modules/journal/journal.routes.js";
import habits from "./modules/habits/habits.routes.js";
import users from "./modules/users/users.routes.js";

const app = express();
app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }));
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());

app.get("/api/health", (req, res) => res.json({ success: true, message: "Bloom 22 API is running 🌸" }));
for (const [path, router] of Object.entries({ auth, ai, tasks, goals, journal, habits, users })) app.use(`/api/${path}`, router);

app.use((err, req, res, next) => {
  if (err instanceof ZodError) return res.status(400).json({ message: err.issues[0].message });
  if (err.code === "P2002") return res.status(409).json({ message: "Cet élément existe déjà." });
  if (err.status && err.status < 500) return res.status(err.status).json({ message: "Requête invalide." });
  console.error(err);
  res.status(500).json({ message: "Erreur du serveur." });
});

export default app;
