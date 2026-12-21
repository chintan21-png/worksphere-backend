import type { Request, Response, NextFunction } from "express";

import { getAllUsers, registerUser } from "./user.service.js";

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

export async function createUserController(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const user = await registerUser(req.body);

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: user,
        });
    } catch (error) {
        next(error);
    }
}

