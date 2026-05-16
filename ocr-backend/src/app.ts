import express from "express";
import cors from "cors";

import actaRoutes from "./routes/acta.routes";

const app = express();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());

app.use("/api/actas", actaRoutes);

export default app;
