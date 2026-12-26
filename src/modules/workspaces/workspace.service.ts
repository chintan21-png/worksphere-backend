import { createWorkspace, findWorkspacesByUserId, deleteWorkspace, findUserByEmail, findMembership, createWorkspaceMember } from "./workspace.repository.js";
import { ApiError } from "../../utils/api-error.js";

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

export async function addWorkspaceMemberService(
    email: string,
    workspaceId: string
) {
    const user = await findUserByEmail(email);

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    const existingMembership = await findMembership(
        user.id,
        workspaceId
    );

    if (existingMembership) {
        throw new ApiError(
            409,
            "User is already a member of this workspace"
        );
    };

    const membership = await createWorkspaceMember(
        user.id,
        workspaceId
    );

    return membership;

};