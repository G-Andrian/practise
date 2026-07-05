import * as studentService from "../services/student.service.js";

export async function getStudents(req, res) {
    const students = await studentService.getStudents();
    res.json(students);
}

export async function createStudent(req, res) {
    const student = await studentService.createStudent(req.body);
    res.status(201).json(student);
}

export async function update(req, res) {
    try {
        const student = await studentService.updateStudent(
            req.params.id,
            req.body
        );

        res.json(student);
    } catch (error) {
        res.status(400).json({
            message: error.message || "Помилка оновлення"
        });
    }
}

export async function deleteStudent(req, res) {
    await studentService.deleteStudent(req.params.id);

    res.json({
        message: "Студента видалено"
    });
}

export { update as updateStudent };