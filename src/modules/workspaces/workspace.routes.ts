import { Router } from "express";
import { authenticate } from "../auth/auth.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { createWorkspaceSchema } from "./workspace.validation.js";
import { createWorkspaceController, getUserWorkspacesController, deleteWorkspaceController } from "./workspace.controller.js";
import { requireWorkspaceRole } from "./workspace.middleware.js";
import { WorkspaceRole } from "../../generated/prisma/enums.js";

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

router.get("/:workspaceId/owner-test",
    authenticate,
    requireWorkspaceRole([WorkspaceRole.OWNER]),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "You have OWNER access to this workspace",
        })
    }
)

router.delete("/:workspaceId",
    authenticate,
    requireWorkspaceRole([WorkspaceRole.OWNER]),
    deleteWorkspaceController
);

export default router;