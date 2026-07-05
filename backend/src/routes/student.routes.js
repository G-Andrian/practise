import { Router } from "express";

import {
    getStudents,
    createStudent,
    update,
    deleteStudent
} from "../controllers/student.controller.js";

import { authMiddleware as auth } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", auth, getStudents);
router.post("/", auth, createStudent);
router.put("/:id", auth, update);
router.delete("/:id", auth, deleteStudent);

export default router;