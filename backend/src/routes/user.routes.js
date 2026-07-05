import { Router } from "express";

import { authMiddleware } from "../middleware/auth.middleware.js";
import admin from "../middleware/admin.middleware.js";

import {
    getAll,
    getTeachers,
    create,
    update,
    remove,
    reset
} from "../controllers/user.controller.js";

const router = Router();
router.patch(
    "/:id/password",
    authMiddleware,
    admin,
    reset
);

router.put("/:id", authMiddleware, admin, update);

router.get("/", authMiddleware, admin, getAll);

router.get("/teachers", authMiddleware, admin, getTeachers);

router.post("/", authMiddleware, admin, create);

router.delete("/:id", authMiddleware, admin, remove);

export default router;