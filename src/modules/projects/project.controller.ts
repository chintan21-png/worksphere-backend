import type { Request, Response } from "express";
import { ApiError } from "../../utils/api-error.js";

import { createProjectService } from "./project.service.js";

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