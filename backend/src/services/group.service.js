import prisma from "../config/prisma.js";

export async function getAllGroups() {
    return await prisma.studentGroup.findMany();
}

export async function createGroup(data) {
    return await prisma.studentGroup.create({
        data
    });
}

export async function updateGroup(id, data) {
    return await prisma.studentGroup.update({
        where: {
            id: Number(id)
        },
        data: {
            name: data.name,
            course: Number(data.course)
        }
    });
}

export async function deleteGroup(id) {
    return await prisma.studentGroup.delete({
        where: {
            id: Number(id)
        }
    });
}