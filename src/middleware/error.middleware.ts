import type {
    Request,
    Response,
    NextFunction
} from "express";

import { ApiError } from "../utils/api-error.js";
import { Prisma } from "../generated/prisma/client.js";
export function errorHandler(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
): void {

    const isUniqueConstraintError =
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2002";

    const statusCode =
        err instanceof ApiError
            ? err.statusCode
            : isUniqueConstraintError
                ? 409
                : 500;

    const message =
        err instanceof ApiError
            ? err.message
            : isUniqueConstraintError
                ? "A record with this value already exists"
                : "Internal Server Error";

    if (statusCode === 500) {
        console.error(err);
    }

    res.status(statusCode).json({
        success: false,
        message
    });
}