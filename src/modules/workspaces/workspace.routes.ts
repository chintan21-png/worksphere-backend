import { Router } from "express";
import { authenticate } from "../auth/auth.middleware.js";
import { validate } from "../../middleware/validate.middleware.js";
import { createWorkspaceSchema, addWorkspaceMemberSchema, updateWorkspaceMemberRoleSchema, transferWorkspaceOwnershipSchema } from "./workspace.validation.js";
import { createWorkspaceController, getUserWorkspacesController, deleteWorkspaceController, addWorkspaceMemberController, getWorkspaceMembersController, updateWorkspaceMemberRoleController, transferWorkspaceOwnershipController } from "./workspace.controller.js";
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

router.post("/:workspaceId/members",
    authenticate,
    requireWorkspaceRole([
        WorkspaceRole.OWNER,
        WorkspaceRole.ADMIN,
    ]),
    validate(addWorkspaceMemberSchema),
    addWorkspaceMemberController
);

router.get(
    "/:workspaceId/members",
    authenticate,
    requireWorkspaceRole([
        WorkspaceRole.OWNER,
        WorkspaceRole.ADMIN,
        WorkspaceRole.MEMBER,
    ]),
    getWorkspaceMembersController
);

router.patch(
    "/:workspaceId/members/:userId/role",
    authenticate,
    requireWorkspaceRole([
        WorkspaceRole.OWNER,
        WorkspaceRole.ADMIN,
    ]),
    validate(updateWorkspaceMemberRoleSchema),
    updateWorkspaceMemberRoleController
);

router.patch(
    "/:workspaceId/transfer-ownership",
    authenticate,
    requireWorkspaceRole([WorkspaceRole.OWNER]),
    validate(transferWorkspaceOwnershipSchema),
    transferWorkspaceOwnershipController
);

export default router;