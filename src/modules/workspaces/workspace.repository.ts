import { prisma } from "../../config/prisma.js";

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