import { Router } from "express";
import {
    createUser,
    updateUser,
    getByEmail,
    getById,
} from "./user.service.js";

const router = Router();

router.post("/signup", createUser);
router.put("/:id", updateUser);
router.get("/by-email", getByEmail);
router.get("/:id", getById);

export default router;