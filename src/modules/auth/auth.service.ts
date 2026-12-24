import { ApiError } from "../../utils/api-error.js";
import { verifyPassword } from "../../utils/password.js";

import { findUserByEmail } from "./auth.repository.js";
import { generateAccessToken } from "../../utils/token.js";
import { findUserById } from "./auth.repository.js";

export async function loginUser(data: {
    email: string;
    password: string;
}) {
    const user = await findUserByEmail(data.email);

    if(!user) {
        throw new ApiError(401, "Invalid email or password");
    }

    const isPasswordValid = await verifyPassword(
        data.password,
        user.password,
    )

    if (!isPasswordValid) {
        throw new ApiError(401, "Invalid email or password");
    };

    const accessToken = generateAccessToken(user.id);

    const { password, ...safeUser } = user;
    return {
        user: safeUser,
        accessToken,
    };
};

export async function getAuthenticatedUser(userId: string) {
    const user = await findUserById(userId);

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    return user;
};