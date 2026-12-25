import type { Response, NextFunction } from "express";
import type { AuthenticatedRequest } from "../auth/auth.middleware.js";
import { ApiError } from "../../utils/api-error.js";
import { findMembership } from "./workspace.repository.js";
import type { WorkspaceRole } from "../../generated/prisma/enums.js";

export function requireWorkspaceRole(
    allowedRoles: WorkspaceRole[]
) {
    return async (
        req: AuthenticatedRequest,
        res: Response,
        next: NextFunction
    ): Promise<void> => {
        try {
            if (!req.userId) {
                throw new ApiError(401, "Authentication required");
            }

            const workspaceId = req.params.workspaceId;

            if (typeof workspaceId !== "string" || !workspaceId) {
                throw new ApiError(400, "Workspace ID is required");
            }

            const membership = await findMembership(
                req.userId,
                workspaceId
            );

            if (!membership) {
                throw new ApiError(403, "You are not a member of this workspace");
            }

            if (!allowedRoles.includes(membership.role)) {
                throw new ApiError(403, "You don't have permission to perform this action");
            }

            next();
        } catch (error) {
            next(error);
        }
    }
}