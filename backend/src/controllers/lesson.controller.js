import * as lessonService from "../services/lesson.service.js";

export async function getLessons(req, res) {
    const lessons = await lessonService.getAllLessons(req.user);
    res.json(lessons);
}

export async function createLesson(req, res) {
    if (req.user.role !== "ADMIN") {
        return res.status(403).json({
            message: "Недостатньо прав"
        });
    }

    const lesson = await lessonService.createLesson(req.body);
    res.status(201).json(lesson);
}

export async function update(req, res) {
    if (req.user.role !== "ADMIN") {
        return res.status(403).json({
            message: "Недостатньо прав"
        });
    }

    try {
        const lesson = await lessonService.updateLesson(
            req.params.id,
            req.body
        );

        res.json(lesson);
    } catch {
        res.status(400).json({
            message: "Помилка оновлення"
        });
    }
}

export async function deleteLesson(req, res) {
    if (req.user.role !== "ADMIN") {
        return res.status(403).json({
            message: "Недостатньо прав"
        });
    }

    await lessonService.deleteLesson(req.params.id);

    res.json({
        message: "Заняття видалено"
    });
}

export { update as updateLesson };