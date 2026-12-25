import { Router } from "express";
import { authenticate } from "../auth/auth.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { createWorkspaceSchema } from "./workspace.validation.js";
import { createWorkspaceController, getUserWorkspacesController } from "./workspace.controller.js";

const router = Router();

router.post("/",
    authenticate,
    validate(createWorkspaceSchema),
    createWorkspaceController
);

router.get(
    "/",
    authenticate,
    getUserWorkspacesController
);

export default router;