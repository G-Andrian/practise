import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";

// ВАЖЛИВО: у Prisma model User поле 'email' може бути відсутнім у вашій реальній міграції/БД.
// Тому тут використовуємо email тільки якщо Prisma дозволяє його запис.
function normalizeEmail(value) {
    if (!value) return null;
    const s = String(value).trim();
    return s.length ? s : null;
}


export async function resetPassword(id, password) {

    const hash = await bcrypt.hash(password, 10);

    return await prisma.user.update({

        where: {
            id: Number(id)
        },

        data: {
            password: hash
        }

    });

}

export async function getAllUsers() {

    return await prisma.user.findMany({

        select: {
            id: true,
            login: true,
            email: true,
            role: true,
            createdAt: true
        },

        orderBy: {
            id: "asc"
        }

    });

}

export async function getTeachers() {

    return await prisma.user.findMany({

        where: {
            role: "TEACHER"
        },

        select: {
            id: true,
            login: true
        },

        orderBy: {
            login: "asc"
        }

    });

}

export async function createUser(data) {

    if (!data?.login) {
        throw new Error("Логін обов'язковий");
    }

    if (!data?.password || String(data.password).trim().length === 0) {
        throw new Error("Пароль обов'язковий");
    }

    // У вашій поточній БД/Prisma runtime поле email не підтримується.
    // Щоб створення користувачів гарантовано працювало — не передаємо email в create.
    // (Якщо потім ви виправите міграції/генерацію Prisma — додамо назад.)
    const password = await bcrypt.hash(String(data.password), 10);

    const createData = {
        login: String(data.login).trim(),
        password,
        role: data?.role ?? "TEACHER"
    };


    try {

        return await prisma.user.create({


            data: createData,

            select: {

                id: true,
                login: true,
                role: true,
                createdAt: true

            }

        });

    } catch (error) {

        if (error?.code === "P2002") {
            throw new Error("Користувач з таким логіном або email вже існує");
        }

        throw error;

    }

}



export async function deleteUser(id) {

    return await prisma.user.delete({

        where: {

            id: Number(id)

        }

    });

}

export async function updateUser(id, data) {

    return await prisma.user.update({

        where: {
            id: Number(id)
        },

        data: {

            login: data.login,

            email: data.email,

            role: data.role

        },

        select: {

            id: true,
            login: true,
            email: true,
            role: true,
            createdAt: true

        }

    });

}