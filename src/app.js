import express from "express";
import cors from "cors";
import newsRoutes from "./routes/newsRoutes.js";
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Health check API
app.get("/", (req, res) => {
    res.json({
        status: "success",
        message: "Auto News Platform API is running 🚀"
    });
});

import aiRoutes from "./routes/aiRoutes.js";
app.use("/api", newsRoutes);
app.use("/api", aiRoutes);

export default app;
