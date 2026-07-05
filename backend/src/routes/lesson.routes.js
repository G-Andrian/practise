import { Router } from "express";

import {
    getLessons,
    createLesson,
    update,
    deleteLesson
} from "../controllers/lesson.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router();

router.use(authMiddleware);

router.get("/", getLessons);

router.post("/", createLesson);
router.put("/:id", update);
router.delete("/:id", deleteLesson);

export default router;