import "dotenv/config";
import express from "express";
import { PrismaClient } from "@prisma/client";
import router from "./routes";
import { createClient } from "@supabase/supabase-js";
import type { NextFunction, Request, Response } from "express";

const app = express();
const prisma = new PrismaClient();

// --- Supabase Client ---
const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY! // backend uses secret key
);

async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).send("No token provided");

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) return res.status(401).send("Invalid token");

  res.locals.user = data.user;
  next();
}

// --- Middleware ---
app.use(express.json());

// --- Root Route ---
app.get("/", (req, res) => {
  res.send("This is your captain speaking!Scout backend is live and ready for action.");
});

// --- Auth Routes ---
app.post("/auth/signup", async (req, res) => {
  const { email, password } = req.body;
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return res.status(400).json({ error: error.message });
  res.json({ user: data.user });
});

app.post("/auth/signin", async (req, res) => {
  const { email, password } = req.body;
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return res.status(400).json({ error: error.message });
  res.json({ session: data.session });
});

// --- Protected Example Route ---
app.get("/tasks", authMiddleware, async (req, res) => {
  // Example: fetch tasks tied to the authenticated user
  const tasks = await prisma.task.findMany({
    where: { userId: res.locals.user.id },
  });
  res.json({ tasks });
});

// --- API Router ---
app.use("/api", router);

// --- Server Start ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Scout running on http://localhost:${PORT}`);
});
