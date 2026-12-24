import { Router } from "express";
import { loginController } from "./auth.controller.js";
import { validate } from "../../middleware/validate.middleware.js";
import { loginSchema } from "./auth.validation.js";
import { getProfileController } from "./auth.controller.js";
import { authenticate } from "./auth.middleware.js";

const router = Router();

router.post("/login", validate(loginSchema), loginController);
router.get("/profile", authenticate, getProfileController);

export default router;