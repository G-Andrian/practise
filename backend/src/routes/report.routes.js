import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { getGroupReport } from "../controllers/report.controller.js";

const router = Router();

router.use(authMiddleware);

router.get("/group/:groupId", getGroupReport);

export default router;