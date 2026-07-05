import express from "express";
import cors from "cors";
import prisma from "./config/prisma.js";
import authRoutes from "./routes/auth.routes.js";
import { authMiddleware } from "./middleware/auth.middleware.js";
import groupRoutes from "./routes/group.routes.js";
import studentRoutes from "./routes/student.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import subjectRoutes from "./routes/subject.routes.js";
import lessonRoutes from "./routes/lesson.routes.js";
import attendanceRoutes from "./routes/attendance.routes.js";
import reportRoutes from "./routes/report.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/groups", groupRoutes);

app.use("/api/students", studentRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/subjects", subjectRoutes);

app.use("/api/lessons", lessonRoutes);

app.use("/api/attendance", attendanceRoutes);

app.use("/api/reports", reportRoutes);

app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
    res.json({ message: "Attendance API працює" });
});

app.get("/test-db", async (req, res) => {
    const users = await prisma.user.findMany();
    res.json(users);
});

app.get("/profile", authMiddleware, (req, res) => {

    res.json({
        message: "Доступ дозволено",
        user: req.user
    });

});

export default app;