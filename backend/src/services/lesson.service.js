import prisma from "../config/prisma.js";

export async function getAllLessons(user) {
    const where = user.role === "ADMIN"
        ? {}
        : {
            subject: {
                teacherId: user.id
            }
        };

    return await prisma.lesson.findMany({
        where,
        include: {
            subject: true,
            group: true
        },
        orderBy: {
            lessonDate: "desc"
        }
    });
}

export async function createLesson(data) {
    return await prisma.lesson.create({
        data: {
            lessonDate: new Date(data.lessonDate),
            lessonNumber: Number(data.lessonNumber),
            classroom: data.classroom,
            subjectId: Number(data.subjectId),
            groupId: Number(data.groupId)
        }
    });
}

export async function updateLesson(id, data) {
    return await prisma.lesson.update({
        where: {
            id: Number(id)
        },
        data: {
            lessonDate: new Date(data.lessonDate),
            lessonNumber: Number(data.lessonNumber),
            classroom: data.classroom,
            subjectId: Number(data.subjectId),
            groupId: Number(data.groupId)
        }
    });
}

export async function deleteLesson(id) {
    return await prisma.lesson.delete({
        where: {
            id: Number(id)
        }
    });
}