import type { User } from "./user.types.js";

const users: User[] = [
    {
        id: 1,
        name: "XYZ",
        email: "xyz@email.com",

    },
    {
        id: 2,
        name: "ABC",
        email: "abc@example.com"
    },
];

export function findAllUsers(): User[] {
    return users;
};