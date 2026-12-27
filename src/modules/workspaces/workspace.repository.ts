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