import { z } from "zod";

export const createProjectSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, "Project name must be at least 3 characters")
        .max(100, "Project name cannot exceed 100 characters"),

    description: z
        .string()
        .trim()
        .max(1000, "Description cannot exceed 1000 characters")
        .optional(),
});

export const updateProjectSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, "Project name must be at least 3 characters")
        .max(100, "Project name cannot exceed 100 characters")
        .optional(),

    description: z
        .string()
        .trim()
        .max(1000, "Description cannot exceed 1000 characters")
        .optional(),
}).refine(
    (data) =>
        data.name !== undefined ||
        data.description !== undefined,
    {
        message: "At least one field is required to update a project",
    }
);

export const deleteProjectSchema = z.object({
    params: z.object({
        workspaceId: z.string().uuid("Invalid workspace ID"),
        projectId: z.string().uuid("Invalid project ID"),
    }),
});

