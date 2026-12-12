import express from "express";
import { requestLogger } from "./middleware/requestLogger.js";
import userRoutes from "./modules/users/user.routes.js";

const app = express();

app.use(requestLogger);

app.use(express.json());

app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "worksphere API is running",
    })
});

app.use("/api/v1/users", userRoutes);

export default app;