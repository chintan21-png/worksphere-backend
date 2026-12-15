import type {
    Request,
    Response,
    NextFunction
} from "express";

import type { ZodType } from "zod";
import { ApiError } from "../utils/api-error.js";

export function validate(schema: ZodType) {
    return (
        req: Request,
        res: Response,
        next: NextFunction
    ): void => {

        const result = schema.safeParse(req.body);

        if (!result.success) {
            const message = result.error.issues
                .map((issue) => issue.message)
                .join(", ");

            next(new ApiError(400, message));
            return;
        }

        req.body = result.data;

        next();
    };
}
