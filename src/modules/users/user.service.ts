import { ApiError } from "../../utils/api-error.js";
import { hashPassword } from "../../utils/password.js";
import { createUser, findAllUsers, findUserByEmail } from "./user.repository.js";

export function getAllUsers() {
    const users = findAllUsers();

    return users;
};

export async function registerUser(data: {
    name: string;
    email: string;
    password: string;
}) {
    const existingUser = await findUserByEmail(data.email);

    if (existingUser) {
        throw new ApiError(409, "Email already exist");
    }

    const hashedPassword = await hashPassword(data.password);

    const user = await createUser({
        name: data.name,
        email: data.email,
        password: hashedPassword,
    });

    return user;
}