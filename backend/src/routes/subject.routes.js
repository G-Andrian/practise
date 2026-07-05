import { Router } from "express";
import * as subjectController from "../controllers/subject.controller.js";
import { authMiddleware as auth } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", auth, subjectController.getSubjects);
router.post("/", auth, subjectController.createSubject);
router.put("/:id", auth, subjectController.updateSubject);
router.delete("/:id", auth, subjectController.deleteSubject);

export default router;