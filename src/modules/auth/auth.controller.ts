import type { Request, Response, NextFunction } from "express";
import { loginUser } from "./auth.service.js";
import type { AuthenticatedRequest } from "./auth.middleware.js";
import { getAuthenticatedUser } from "./auth.service.js";
import { ApiError } from "../../utils/api-error.js";

export async function loginController(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const result = await loginUser(req.body);

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

export async function getProfileController(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        if (!req.userId) {
            throw new ApiError(401, "Authentication required");
        }

        const user = await getAuthenticatedUser(req.userId);

        res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            data: user,
        });
    } catch (error) {
        next(error);
    }
}
