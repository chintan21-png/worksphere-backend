import type { Request, Response } from "express";

import { getAllUsers } from "./user.service.js";

export function getUsers(
    req: Request,
    res: Response,
): void {
    const users = getAllUsers();

    res.status(200).json({
        success: true,
        message: "Users Fetched Successfully",
        data: users
    });
};