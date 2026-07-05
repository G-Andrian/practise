import prisma from "../config/prisma.js";

export async function getStats(req, res) {

    const groups = await prisma.studentGroup.count();
    const students = await prisma.student.count();
    const subjects = await prisma.subject.count();
    const lessons = await prisma.lesson.count();
    const groupsWithStudents = await prisma.studentGroup.findMany({
        include: {
            students: true
        }
    });

    res.json({
        groups,
        students,
        subjects,
        lessons,
        groupStats: groupsWithStudents.map(group => ({
            name: group.name,
            students: group.students.length
        }))
    });

}