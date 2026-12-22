import { prisma } from "../../config/prisma.js";
import { Prisma } from "../../generated/prisma/client.js";

export function findUserByEmail(email: string) {
    return prisma.user.findUnique({
        where: {
            email,
        }
    })
}