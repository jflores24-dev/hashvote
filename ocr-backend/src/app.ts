import express from "express";

import actaRoutes from "./routes/acta.routes";

const app = express();

app.use(express.json());

app.use("/api/actas", actaRoutes);

export default app;