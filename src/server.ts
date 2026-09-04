import "dotenv/config";
import express from "express";
import { PrismaClient } from "@prisma/client";
import router from "./routes";

const app = express();
const prisma = new PrismaClient();

app.get("/", (req, res) => {
  res.send("Scout backend is live 🚀");
});

// ... your other routes

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

app.use(express.json());
app.use("/api", router);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Scout running on http://localhost:${PORT}`);
});
