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
}