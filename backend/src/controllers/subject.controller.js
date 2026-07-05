import * as subjectService from "../services/subject.service.js";

export async function getSubjects(req, res) {
    const subjects = await subjectService.getAllSubjects(req.user);
    res.json(subjects);
}

export async function createSubject(req, res) {
    if (req.user.role !== "ADMIN") {
        return res.status(403).json({
            message: "Недостатньо прав"
        });
    }

    const subject = await subjectService.createSubject(req.body);
    res.status(201).json(subject);
}

export async function update(req, res) {
    if (req.user.role !== "ADMIN") {
        return res.status(403).json({
            message: "Недостатньо прав"
        });
    }

    try {
        const subject = await subjectService.updateSubject(
            req.params.id,
            req.body
        );

        res.json(subject);
    } catch {
        res.status(400).json({
            message: "Помилка оновлення"
        });
    }
}

export { update as updateSubject };

export async function deleteSubject(req, res) {
    if (req.user.role !== "ADMIN") {
        return res.status(403).json({
            message: "Недостатньо прав"
        });
    }

    await subjectService.deleteSubject(req.params.id);

    res.json({
        message: "Предмет видалено"
    });
}