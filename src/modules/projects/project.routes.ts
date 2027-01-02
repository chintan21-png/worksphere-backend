import { Router } from "express";
import { authenticate } from "../auth/auth.middleware.js";
import { requireWorkspaceRole } from "../workspaces/workspace.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";

import { createProjectController, getProjectsController, updateProjectController, deleteProjectController } from "./project.controller.js";
import { createProjectSchema, updateProjectSchema } from "./project.validation.js";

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

router.patch("/:workspaceId/projects/:projectId",
    authenticate,
    requireWorkspaceRole(["OWNER", "ADMIN"]),
    validate(updateProjectSchema),
    updateProjectController
);

router.delete("/:workspaceId/projects/:projectId",
    authenticate,
    requireWorkspaceRole(["OWNER", "ADMIN"]),
    deleteProjectController
)

export default router;