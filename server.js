import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { connectDB } from "./src/db/connection.js";
import authRoutes from "./src/routes/auth.routes.js";
import taskRoutes from "./src/routes/task.routes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("API is health checkup"));

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.listen(process.env.PORT || 5000, () =>
  console.log("======Server running======")
);
