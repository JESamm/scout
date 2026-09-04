import { Router } from "express";
import { cedricHandler } from "../services/cedric";
import { sassyHandler } from "../services/sassy";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// Cedric & Sassy endpoints
router.post("/cedric", cedricHandler);
router.post("/sassy", sassyHandler);

// Fetch all tasks
router.get("/tasks", async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

// Fetch all personas
router.get("/personas", async (req, res) => {
  try {
    const personas = await prisma.persona.findMany();
    res.json(personas);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch personas" });
  }
});

export default router;
