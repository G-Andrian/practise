import prisma from "../config/prisma.js";

export async function getAllSubjects(user) {
    const where = user.role === "ADMIN"
        ? {}
        : {
            teacherId: user.id
        };

    return await prisma.subject.findMany({
        where,
        include: {
            teacher: {
                select: {
                    id: true,
                    login: true
                }
            }
        }
    });
}

export async function createSubject(data) {
    return await prisma.subject.create({
        data
    });
}

export async function updateSubject(id, data) {
    return await prisma.subject.update({
        where: {
            id: Number(id)
        },
        data: {
            name: data.name,
            teacherId: Number(data.teacherId)
        }
    });
}

export async function deleteSubject(id) {
    return await prisma.subject.delete({
        where: {
            id: Number(id)
        }
    });
}