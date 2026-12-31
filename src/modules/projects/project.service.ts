import { ApiError } from "../../utils/api-error.js";

import {
    createProject,
    findProjectByName,
    getProjectsByWorkspaceId
} from "./project.repository.js";

import type { CreateProjectInput } from "./project.types.js";

export async function createProjectService(
    workspaceId: string,
    data: CreateProjectInput
) {
    const existingProject = await findProjectByName(
        workspaceId,
        data.name
    );

    if (existingProject) {
        throw new ApiError(
            409,
            "A project with this name already exists in this workspace"
        );
    }

    const project = await createProject(workspaceId, data);

    return project;
}

export async function getProjectsByWorkspaceIdService(
    workspaceId: string
) {
    const projects = await getProjectsByWorkspaceId(workspaceId);

    return projects;
}