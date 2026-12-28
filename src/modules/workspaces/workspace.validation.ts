import { z } from "zod";

export const createWorkspaceSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Workspace name must contain at least 2 characters")
        .max(100, "Workspace name cannot exceed 100 characters"),
});

export const addWorkspaceMemberSchema = z.object({
    email: z
        .string()
        .trim()
        .email("Please provide a valid email address")
        .toLowerCase(),
});

export const updateWorkspaceMemberRoleSchema = z.object({
    role: z.enum(["OWNER", "ADMIN", "MEMBER"]),
});

export const transferWorkspaceOwnershipSchema = z.object({
    newOwnerId: z.string().uuid("A valid new owner ID is required"),
});