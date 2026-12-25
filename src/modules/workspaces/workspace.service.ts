import { createWorkspace, findWorkspacesByUserId } from "./workspace.repository.js";

export async function createWorkspaceService(
    data: { name: string },
    userId: string
) {
    const workspace = await createWorkspace({
        name: data.name,
        userId,
    });

    return workspace;
};

export async function getUserWorkspaces(userId: string) {
    const workspaces = await findWorkspacesByUserId(userId);

    return workspaces;
};