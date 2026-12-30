import express from "express";
import { requestLogger } from "./middleware/requestLogger.js";
import { errorHandler } from "./middleware/error.middleware.js";
import userRoutes from "./modules/users/user.routes.js";
import authRoutes from "./modules/auth/auth.routes.js";
import workspaceRoutes from "./modules/workspaces/workspace.routes.js";
import projectRoutes from "./modules/projects/project.routes.js";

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
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/workspaces", workspaceRoutes);
app.use("/api/v1/workspaces", projectRoutes);

// app.get("/api/v1/test-error", (req,res,next) => {
//     next(new ApiError(400, "This is test error"));
// });

// app.get("/api/v1/test-server-error", (req, res, next) => {
//     next(new Error("Something went wrong internally"));
// });

app.use(errorHandler);

export default app;