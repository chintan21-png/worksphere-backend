import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

import { ApiError } from "../../utils/api-error.js";

export interface AuthenticatedRequest extends Request {
    userId?: string;
}

export function authenticate(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): void {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new ApiError(401, "Authentication required");
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            throw new ApiError(401, "Invalid authentication token");
        }

        const secret = process.env.JWT_ACCESS_SECRET;

        if (!secret) {
            throw new Error("JWT_ACCESS_SECRET is not defined");
        }

        const decoded = jwt.verify(token, secret);

        if (
            typeof decoded === "string" ||
            typeof decoded.userId !== "string"
        ) {
            throw new ApiError(401, "Invalid authentication token");
        }

        req.userId = decoded.userId;

        next();
    }
    catch (error) {
        if (error instanceof ApiError) {
            next(error);
            return;
        }

        if (
            error instanceof jwt.JsonWebTokenError ||
            error instanceof jwt.TokenExpiredError
        ) {
            next(new ApiError(401, "Invalid or expired token"));
            return;
        }

        next(error);
    }
}