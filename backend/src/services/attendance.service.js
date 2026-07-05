import prisma from "../config/prisma.js";

export async function getAttendanceByLesson(lessonId, user) {

    const where = {
        id: Number(lessonId)
    };

    if (user.role === "TEACHER") {
        where.subject = {
            teacherId: user.id
        };
    }

    const lesson = await prisma.lesson.findFirst({
        where,
        include: {
            group: {
                include: {
                    students: true
                }
            }
        }
    });

    if (!lesson) {
        throw new Error("Заняття не знайдено або доступ заборонений");
    }

    const attendance = await prisma.attendance.findMany({
        where: {
            lessonId: Number(lessonId)
        }
    });

    return lesson.group.students.map(student => {

        const record = attendance.find(
            a => a.studentId === student.id
        );

        return {
            studentId: student.id,
            firstName: student.firstName,
            lastName: student.lastName,
            status: record ? record.status : "ABSENT"
        };

    });

}

export async function saveAttendance(data, user) {

    if (!data.length) return [];

    const lesson = await prisma.lesson.findFirst({
        where: {
            id: Number(data[0].lessonId),
            ...(user.role === "TEACHER"
                ? {
                    subject: {
                        teacherId: user.id
                    }
                }
                : {})
        }
    });

    if (!lesson) {
        throw new Error("Недостатньо прав");
    }

    const results = [];

    for (const item of data) {

        const attendance = await prisma.attendance.upsert({

            where: {
                lessonId_studentId: {
                    lessonId: item.lessonId,
                    studentId: item.studentId
                }
            },

            update: {
                status: item.status
            },

            create: {
                lessonId: item.lessonId,
                studentId: item.studentId,
                status: item.status
            }

        });

        results.push(attendance);

    }

    return results;
}