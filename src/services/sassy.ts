import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const sassyHandler = async (req: Request, res: Response) => {
  const { task } = req.body;

  if (task) {
    const newTask = await prisma.task.create({
      data: {
        title: task,
        status: "pending",
        user: {
          connectOrCreate: {
            where: { id: "default-user" },
            create: { id: "default-user", name: "Sammy" }
          }
        }
      }
    });
    return res.json({ persona: "Sassy", message: `Task saved: ${newTask.title}` });
  }

  return res.json({ persona: "Sassy", message: "No task provided." });
};
