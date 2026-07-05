import { Router } from "express";

import {
    getGroups,
    createGroup,
    update,
    deleteGroup
} from "../controllers/group.controller.js";

import { authMiddleware as auth } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", auth, getGroups);
router.post("/", auth, createGroup);
router.put("/:id", auth, update);
router.delete("/:id", auth, deleteGroup);

export default router;