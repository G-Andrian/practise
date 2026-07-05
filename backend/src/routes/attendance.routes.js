import { Router } from "express";

import {
    getAttendance,
    saveAttendance
} from "../controllers/attendance.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router();

router.use(authMiddleware);

router.get("/:lessonId", getAttendance);

router.post("/", saveAttendance);

export default router;