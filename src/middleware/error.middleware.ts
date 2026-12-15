import type {
    Request,
    Response,
    NextFunction
} from "express";

import { ApiError } from "../utils/api-error.js";

export function errorHandler(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
): void {

    const statusCode =
        err instanceof ApiError ? err.statusCode : 500;

    const message =
        err instanceof ApiError
            ? err.message
            : "Internal Server Error";

    if (statusCode === 500) {
        console.error(err);
    }

    res.status(statusCode).json({
        success: false,
        message
    });
}
