import { findAllUsers } from "./user.repository.js";

export function getAllUsers() {
    const users = findAllUsers();

    return users;
};