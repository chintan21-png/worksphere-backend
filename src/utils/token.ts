import jwt from "jsonwebtoken";

const rawSecret = process.env.JWT_ACCESS_SECRET;

if (!rawSecret) {
    throw new Error("JWT_ACCESS_SECRET is not defined");
};

const JWT_ACCESS_SECRET: string = rawSecret;


export function generateAccessToken(userId: string): string {
    return jwt.sign(
        { userId },
        JWT_ACCESS_SECRET,
        {
            expiresIn: "15m",
        }
    );
};