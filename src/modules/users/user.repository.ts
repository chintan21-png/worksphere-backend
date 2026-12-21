import { prisma } from "../../config/prisma.js";

export function findAllUsers() {
    return prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
        }
    })
}

export function findUserByEmail(email: string) {
    return prisma.user.findUnique({
        where: {
            email,
        },
    })
};

export function createUser(data: {
    name: string,
    email: string,
    password: string,
}) {
    return prisma.user.create({
        data,
        select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
        }
    })
};