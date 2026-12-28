import { prisma } from "../../config/prisma.js";
import { WorkspaceRole } from "../../generated/prisma/enums.js";

export function createWorkspace(
    data: {
        name: string;
        userId: string;
    }
) {
    return prisma.workspace.create({
        data: {
            name: data.name,
            memberships: {
                create: {
                    role: "OWNER",
                    user: {
                        connect: {
                            id: data.userId
                        },
                    },
                },
            },
        },
        select: {
            id: true,
            name: true,
            createdAt: true,
            memberships: {
                select: {
                    role: true,
                    userId: true,
                },
            },
        },
    })
};

export function findWorkspacesByUserId(userId: string) {
    return prisma.membership.findMany({
        where: {
            userId,
        },
        select: {
            role: true,
            workspace: {
                select: {
                    id: true,
                    name: true,
                    createdAt: true,
                    updatedAt: true,
                },
            },
        },
    });
};

export function findMembership(
    userId: string,
    workspaceId: string,
) {
    return prisma.membership.findUnique({
        where: {
            userId_workspaceId: {
                userId,
                workspaceId
            },
        },
        select: {
            role: true,
        }
    })
};

export function deleteWorkspace(workspaceId: string) {
    return prisma.workspace.delete({
        where: {
            id: workspaceId,
        },
    });
}

export function findUserByEmail(email: string) {
    return prisma.user.findUnique({
        where: {
            email,
        },
        select: {
            id: true,
            name: true,
            email: true,
        },
    })
}

export function createWorkspaceMember(
    userId: string,
    workspaceId: string,
) {
    return prisma.membership.create({
        data: {
            userId,
            workspaceId,
            role: "MEMBER"
        },
        select: {
            id: true,
            userId: true,
            workspaceId: true,
            role: true,
            createdAt: true,
        },
    })
}

export function findWorkspaceMembers(workspaceId: string) {
    return prisma.membership.findMany({
        where: {
            workspaceId,
        },
        select: {
            id: true,
            role: true,
            createdAt: true,
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },
        },
        orderBy: {
            createdAt: "asc",
        },
    });
}

export function updateWorkspaceMemberRole(
    userId: string,
    workspaceId: string,
    role: WorkspaceRole
) {
    return prisma.membership.update({
        where: {
            userId_workspaceId: {
                userId,
                workspaceId,
            },
        },
        data: {
            role
        },
        select: {
            id: true,
            userId: true,
            workspaceId: true,
            role: true,
            createdAt: true,
        },
    })
}

export async function transferWorkspaceOwnership(
    workspaceId: string,
    currentOwnerId: string,
    newOwnerId: string
) {
    return prisma.$transaction(async (tx) => {
        await tx.$queryRaw`
            SELECT "id"
            FROM "Workspace"
            WHERE "id" = ${workspaceId}
            FOR UPDATE
        `;

        const targetMembership = await tx.membership.findUnique({
            where: {
                userId_workspaceId: {
                    userId: newOwnerId,
                    workspaceId
                },
            },
        });

        if (!targetMembership) {
            return {
                success: false as const,
                reason: "TARGET_NOT_MEMBER" as const,
            };
        }

        const currentOwnerUpdate = await tx.membership.updateMany({
            where: {
                userId: currentOwnerId,
                workspaceId,
                role: "OWNER",
            },
            data: {
                role: "ADMIN",
            },
        });

        if (currentOwnerUpdate.count !== 1) {
            return {
                success: false as const,
                reason: "REQUESTER_NOT_OWNER" as const,
            };
        }

         const updatedMembership = await tx.membership.update({
            where: {
                userId_workspaceId: {
                    userId: newOwnerId,
                    workspaceId,
                },
            },
            data: {
                role: "OWNER",
            },
            select: {
                id: true,
                userId: true,
                workspaceId: true,
                role: true,
                createdAt: true,
            },
        });

        return {
            success: true as const,
            membership: updatedMembership,
        };
    })
}