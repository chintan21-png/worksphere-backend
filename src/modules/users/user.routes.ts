import { Router } from "express";
import { getUsers } from "./user.controller.js";
import { createUserSchema } from "./user.validation.js";
import { validate } from "../../middleware/validate.middleware.js";

const router = Router();

router.get('/', getUsers);

// router.post("/",
//     validate(createUserSchema),
//     (req, res) => {
//         res.status(201).json({
//             success: true,
//             message: "User input validated successfully",
//             data: {
//                 name: req.body.name,
//                 email: req.body.email
//             }
//         })
//     }
// )

export default router;