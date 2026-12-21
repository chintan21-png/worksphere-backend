import type { Request, Response, NextFunction } from "express";

import { getAllUsers } from "./user.service.js";

export async function getUsers(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const users = await getAllUsers();

        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users,
        });
    }
    catch(error) {
        next(error);
    }
};

