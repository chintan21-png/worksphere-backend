import { ApiError } from "../../utils/api-error.js";

import {
    createProject,
    findProjectByName,
    getProjectsByWorkspaceId,
    updateProject,
    getProjectById,
    deleteProject
} from "./project.repository.js";

import type { CreateProjectInput, UpdateProjectInput } from "./project.types.js";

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

export async function updateProjectService(
    workspaceId: string,
    projectId: string,
    data: UpdateProjectInput
) {
    const existingProject = await getProjectById(
        projectId,
        workspaceId
    );

    if (!existingProject) {
        throw new ApiError(
            404,
            "Project not found"
        );
    }

    if (data.name) {
        const projectWithSameName = await findProjectByName(
            workspaceId,
            data.name
        );

        if (
            projectWithSameName &&
            projectWithSameName.id !== projectId
        ) {
            throw new ApiError(
                409,
                "A project with this name already exists in this workspace"
            );
        }
    }

    const updatedProject = await updateProject(
        projectId,
        workspaceId,
        data
    );

    return updatedProject;
};

export async function deleteProjectService(
    workspaceId: string,
    projectId: string
) {
    const existingProject = await getProjectById(
        projectId,
        workspaceId
    );

    if (!existingProject) {
        throw new ApiError(404, "Project not found");
    }

    const deletedProject = await deleteProject(
        projectId,
        workspaceId
    );

    return deletedProject;
};