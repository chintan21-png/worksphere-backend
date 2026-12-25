import { createWorkspace } from "./workspace.repository.js";

export async function createWorkspaceService(
    data: { name: string },
    userId: string
) {
    const workspace = await createWorkspace({
        name: data.name,
        userId,
    });

    return workspace;
}