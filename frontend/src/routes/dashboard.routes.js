import { Router } from "express";

import { authMiddleware } from "../middleware/auth.middleware.js";
import { getStats } from "../controllers/dashboard.controller.js";

const router = Router();

router.get("/", authMiddleware, getStats);

export default router;