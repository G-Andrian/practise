import * as attendanceService from "../services/attendance.service.js";

export async function getAttendance(req, res) {
    try {
        const attendance = await attendanceService.getAttendanceByLesson(
            req.params.lessonId,
            req.user
        );

        res.json(attendance);
    } catch (err) {
        res.status(403).json({
            message: err.message
        });
    }
}

export async function saveAttendance(req, res) {
    try {
        const attendance = await attendanceService.saveAttendance(
            req.body,
            req.user
        );

        res.json(attendance);
    } catch (err) {
        res.status(403).json({
            message: err.message
        });
    }
}