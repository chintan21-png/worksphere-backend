import { prisma } from "../../config/prisma.js";
import type { CreateProjectInput } from "./project.types.js";


export async function createProject(
    workspaceId: string,
    data: CreateProjectInput
) {
    return prisma.project.create({
        data: {
            name: data.name,
            description: data.description,
            workspaceId,
        },
        select: {
            id: true,
            name: true,
            description: true,
            workspaceId: true,
            createdAt: true,
            updatedAt: true,
        },
    });
};

export async function findProjectByName(
    workspaceId: string,
    name: string
) {
    return prisma.project.findUnique({
        where: {
            workspaceId_name: {
                workspaceId,
                name,
            },
        },
        select: {
            id: true,
            name: true,
            workspaceId: true,
        },
    });
}

export async function getProjectsByWorkspaceId(
    workspaceId: string
) {
    return prisma.project.findMany({
        where: {
            workspaceId,
        },
        orderBy: {
            createdAt: "desc",
        },
        select: {
            id: true,
            name: true,
            description: true,
            workspaceId: true,
            createdAt: true,
            updatedAt: true,
        },
    });
}