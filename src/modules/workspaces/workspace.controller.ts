import type { Request, Response, NextFunction } from "express";
import { createWorkspaceService, getUserWorkspaces, deleteWorkspaceService, addWorkspaceMemberService, getWorkspaceMembersService, updateWorkspaceMemberRoleService, transferWorkspaceOwnershipService } from "./workspace.service.js";
import { ApiError } from "../../utils/api-error.js";
import type { AuthenticatedRequest } from "../auth/auth.middleware.js";
import { findMembership } from "./workspace.repository.js";

export async function createWorkspaceController(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        if (!req.userId) {
            throw new ApiError(401, "Authentication required");
        }

        const workspace = await createWorkspaceService(
            req.body,
            req.userId
        );

        res.status(201).json({
            success: true,
            message: "Workspace created successfully",
            data: workspace,
        });
    }

    catch (error) {
        next(error);
    }
};

export async function getUserWorkspacesController(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        if (!req.userId) {
            throw new ApiError(401, "Authentication required");
        }

        const workspaces = await getUserWorkspaces(req.userId);

        res.status(200).json({
            success: true,
            message: "Workspaces fetched successfully",
            data: workspaces,
        });
    } catch (error) {
        next(error);
    }
};

export async function deleteWorkspaceController(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const workspaceId = req.params.workspaceId;

        if (typeof workspaceId !== "string" || !workspaceId) {
            throw new ApiError(400, "Workspace ID is required");
        }

        await deleteWorkspaceService(workspaceId);

        res.status(200).json({
            success: true,
            message: "Workspace deleted successfully",
        });
    } catch (error) {
        next(error);
    }
};


export async function addWorkspaceMemberController(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const workspaceId = req.params.workspaceId;
        const { email } = req.body;

        if (typeof workspaceId !== "string" || !workspaceId) {
            throw new ApiError(400, "Workspace ID is required");
        }

        const membership = await addWorkspaceMemberService(
            email,
            workspaceId
        );

        res.status(201).json({
            success: true,
            message: "Workspace member added successfully",
            data: membership,
        });
    } catch (error) {
        next(error);
    }
}

export async function getWorkspaceMembersController(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const workspaceId = req.params.workspaceId;

        if (typeof workspaceId !== "string" || !workspaceId) {
            throw new ApiError(400, "Workspace ID is required");
        }

        const members = await getWorkspaceMembersService(workspaceId);

        res.status(200).json({
            success: true,
            message: "Workspace members fetched successfully",
            data: members,
        });
    } catch (error) {
        next(error);
    }
}

export async function updateWorkspaceMemberRoleController(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const workspaceId = req.params.workspaceId;
        const targetUserId = req.params.userId;
        const { role } = req.body;

        if (!req.userId) {
            throw new ApiError(401, "Authentication required");
        }

        if (typeof workspaceId !== "string" || !workspaceId || typeof targetUserId !== "string" || !targetUserId) {
            throw new ApiError(
                400,
                "Workspace ID and User ID are required"
            );
        }

        const requesterMembership = await findMembership(
            req.userId,
            workspaceId
        );

        if (!requesterMembership) {
            throw new ApiError(
                403,
                "You are not a member of this workspace"
            );
        }

        const updatedMembership = await updateWorkspaceMemberRoleService(
            workspaceId,
            targetUserId,
            role,
            req.userId,
            requesterMembership.role
        );

        res.status(200).json({
            success: true,
            message: "Workspace member role updated successfully",
            data: updatedMembership,
        });
    }
    catch (error) {
        next(error);
    }
}

export async function transferWorkspaceOwnershipController(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const workspaceId = req.params.workspaceId;
        const { newOwnerId } = req.body;

        if (!req.userId) {
            throw new ApiError(401, "Authentication required");
        }

        if (typeof workspaceId !== "string" || !workspaceId) {
            throw new ApiError(400, "Workspace ID is required");
        }

        const updatedMembership = await transferWorkspaceOwnershipService(
            workspaceId,
            newOwnerId,
            req.userId
        );

        res.status(200).json({
            success: true,
            message: "Workspace ownership transferred successfully",
            data: updatedMembership,
        });
    } catch (error) {
        next(error);
    }
}