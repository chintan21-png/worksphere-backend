import { Router } from "express";
import { authenticate } from "../auth/auth.middleware.js";
import { requireWorkspaceRole } from "../workspaces/workspace.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";

import { createProjectController, getProjectsController } from "./project.controller.js";
import { createProjectSchema } from "./project.validation.js";

const router = Router();

router.post("/:workspaceId/projects",
    authenticate,
    requireWorkspaceRole(["OWNER", "ADMIN"]),
    validate(createProjectSchema),
    createProjectController
)

router.get("/:workspaceId/projects",
    authenticate,
    requireWorkspaceRole(["OWNER", "ADMIN", "MEMBER"]),
    getProjectsController
)

export default router;