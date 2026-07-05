import prisma from "../config/prisma.js";

export async function getStudents() {
    return await prisma.student.findMany({
        include: {
            group: true
        }
    });
}

export async function createStudent(data) {
    return await prisma.student.create({
        data: {
            firstName: data.firstName,
            lastName: data.lastName,
            studentNumber: data.studentNumber,
            email: data.email,
            groupId: Number(data.groupId)
        }
    });
}

export async function updateStudent(id, data) {
    return await prisma.student.update({
        where: {
            id: Number(id)
        },
        data: {
            firstName: data.firstName,
            lastName: data.lastName,
            studentNumber: data.studentNumber,
            email: data.email,
            groupId: Number(data.groupId)
        }
    });
}

export async function deleteStudent(id) {
    return await prisma.student.delete({
        where: {
            id: Number(id)
        }
    });
}