import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const cedricHandler = async (req: Request, res: Response) => {
  const { command } = req.body;

  if (command === "cpu") {
    // Example: log a system check task
    const task = await prisma.task.create({
      data: {
        title: "CPU check",
        status: "completed",
        user: {
          connectOrCreate: {
            where: { id: "system-user" },
            create: { id: "system-user", name: "System" }
          }
        }
      }
    });
    return res.json({ persona: "Cedric", message: `CPU usage stable. Task logged: ${task.id}` });
  }

  return res.json({ persona: "Cedric", message: "Command not recognized." });
};
