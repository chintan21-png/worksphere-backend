import { Router } from "express";
import { getUsers, createUserController } from "./user.controller.js";
import { createUserSchema } from "./user.validation.js";
import { validate } from "../../middleware/validate.middleware.js";

const router = Router();

router.get('/', getUsers);

router.post('/',
    validate(createUserSchema),
    createUserController
);

export default router;