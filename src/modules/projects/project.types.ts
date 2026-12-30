import { z } from "zod";
import { createProjectSchema, updateProjectSchema, deleteProjectSchema } from "./project.validation.js";

export type CreateProjectInput = z.infer<
    typeof createProjectSchema
>;
export type CreateProjectParams = z.infer<
    typeof createProjectSchema
>;

export type UpdateProjectInput = z.infer<
    typeof updateProjectSchema
>;

export type UpdateProjectParams = z.infer<
    typeof updateProjectSchema
>;

export type DeleteProjectParams = z.infer<
    typeof deleteProjectSchema
>;

