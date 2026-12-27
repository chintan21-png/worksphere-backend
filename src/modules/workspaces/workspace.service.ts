import { createWorkspace, findWorkspacesByUserId, deleteWorkspace, findUserByEmail, findMembership, createWorkspaceMember, findWorkspaceMembers, updateWorkspaceMemberRole } from "./workspace.repository.js";
import { ApiError } from "../../utils/api-error.js";
import { WorkspaceRole } from "../../generated/prisma/enums.js";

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

export async function getWorkspaceMembersService(
    workspaceId: string
) {
    const members = await findWorkspaceMembers(workspaceId);

    return members;
}

export async function updateWorkspaceMemberRoleService(
    workspaceId: string,
    targetUserId: string,
    newRole: WorkspaceRole,
    requesterUserId: string,
    requesterRole: WorkspaceRole,
) {
    if(requesterUserId === targetUserId) {
        throw new ApiError(
            403,
            "You cannot change your own workspace role"
        )
    };

    if (
        newRole === "OWNER" &&
        requesterRole !== "OWNER"
    ) {
        throw new ApiError(
            403,
            "Only the workspace OWNER can assign the OWNER role"
        );
    }

    if (requesterRole === "ADMIN") {
        const targetMembership = await findMembership(
            targetUserId,
            workspaceId
        );

        if (!targetMembership) {
            throw new ApiError(404, "Workspace member not found");
        }

        if (targetMembership.role === "ADMIN") {
            throw new ApiError(
                403,
                "ADMIN cannot change another ADMIN's role"
            );
        }
    }

    const updatedMembership = await updateWorkspaceMemberRole(
        targetUserId,
        workspaceId,
        newRole
    );

    return updatedMembership;
};