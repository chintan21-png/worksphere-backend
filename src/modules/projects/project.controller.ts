import type { Request, Response } from "express";
import { ApiError } from "../../utils/api-error.js";

import { createProjectService, getProjectsByWorkspaceIdService, updateProjectService, deleteProjectService } from "./project.service.js";

export async function createProjectController(
    req: Request,
    res: Response
): Promise<void> {
    const { workspaceId } = req.params;

    if (typeof workspaceId !== "string" || !workspaceId) {
        throw new ApiError(400, "Workspace ID is required");
    }

    const project = await createProjectService(
        workspaceId,
        req.body
    );

    res.status(201).json({
        success: true,
        message: "Project created successfully",
        data: project,
    });
}

export async function getProjectsController(
    req: Request,
    res: Response
): Promise<void> {
    const { workspaceId } = req.params;

    if (typeof workspaceId !== "string" || !workspaceId) {
        throw new ApiError(400, "Workspace ID is required");
    }

    const projects = await getProjectsByWorkspaceIdService(
        workspaceId
    );

    res.status(200).json({
        success: true,
        message: "Projects retrieved successfully",
        data: projects,
    });
};

export async function updateProjectController(
    req: Request,
    res: Response
): Promise<void> {
    const { workspaceId, projectId } = req.params;

    if (typeof workspaceId !== "string" || !workspaceId) {
        throw new ApiError(400, "Workspace ID is required");
    }

    if (typeof projectId !== "string" || !projectId) {
        throw new ApiError(400, "Project ID is required");

    }

    const updatedProject = await updateProjectService(
        workspaceId,
        projectId,
        req.body
    );

    res.status(200).json({
        success: true,
        message: "Project updated successfully",
        data: updatedProject,
    });
}

export async function deleteProjectController(
    req: Request,
    res: Response
): Promise<void> {
    const { workspaceId, projectId } = req.params;

    if (typeof workspaceId !== "string" || !workspaceId) {
        throw new ApiError(400, "Workspace ID is required");
    }

    if (typeof projectId !== "string" || !projectId) {
        throw new ApiError(400, "Project ID is required");

    }

    const deletedProject = await deleteProjectService(
        workspaceId,
        projectId
    );

    res.status(200).json({
        success: true,
        message: "Project deleted successfully",
        data: deletedProject,
    });
}