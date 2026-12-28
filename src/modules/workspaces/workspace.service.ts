import { createWorkspace, findWorkspacesByUserId, deleteWorkspace, findUserByEmail, findMembership, createWorkspaceMember, findWorkspaceMembers, updateWorkspaceMemberRole, transferWorkspaceOwnership } from "./workspace.repository.js";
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
    requesterRole: WorkspaceRole
) {
    // 1. Prevent users from changing their own role
    if (requesterUserId === targetUserId) {
        throw new ApiError(
            403,
            "You cannot change your own workspace role"
        );
    }

    // 2. Find the target user's membership
    const targetMembership = await findMembership(
        targetUserId,
        workspaceId
    );

    if (!targetMembership) {
        throw new ApiError(
            404,
            "Workspace member not found"
        );
    }

    // 3. Ownership changes must use a separate transfer operation
    if (newRole === "OWNER") {
        throw new ApiError(
            403,
            "Use the ownership transfer operation to change workspace ownership"
        );
    }

    // 4. Protect the existing OWNER
    if (targetMembership.role === "OWNER") {
        throw new ApiError(
            403,
            "The workspace OWNER cannot be demoted through this operation"
        );
    }

    // 5. ADMIN cannot modify another ADMIN
    if (
        requesterRole === "ADMIN" &&
        targetMembership.role === "ADMIN"
    ) {
        throw new ApiError(
            403,
            "ADMIN cannot change another ADMIN's role"
        );
    }

    // 6. Update the target member's role
    const updatedMembership = await updateWorkspaceMemberRole(
        targetUserId,
        workspaceId,
        newRole
    );

    return updatedMembership;
}

export async function transferWorkspaceOwnershipService(
    workspaceId: string,
    newOwnerId: string,
    currentOwnerId: string
) {
    // 1. Prevent transferring ownership to yourself
    if (currentOwnerId === newOwnerId) {
        throw new ApiError(
            400,
            "You are already the workspace OWNER"
        );
    }

    // 2. Execute the ownership transfer transaction
    const result = await transferWorkspaceOwnership(
        workspaceId,
        currentOwnerId,
        newOwnerId
    );

    if (
        !result.success &&
        result.reason === "TARGET_NOT_MEMBER"
    ) {
        throw new ApiError(
            404,
            "The selected user is not a member of this workspace"
        );
    }

    // 4. Check whether requester is still the OWNER
    if (
        !result.success &&
        result.reason === "REQUESTER_NOT_OWNER"
    ) {
        throw new ApiError(
            403,
            "Only the current workspace OWNER can transfer ownership"
        );
    }

    return result.membership;

}