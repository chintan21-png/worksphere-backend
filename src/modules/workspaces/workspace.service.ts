import { createWorkspace, findWorkspacesByUserId, deleteWorkspace } from "./workspace.repository.js";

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

export async function deleteWorkspaceService(workspaceId: string) {
    const workspace = await deleteWorkspace(workspaceId);

    return workspace;
}
