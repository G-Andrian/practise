import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt.js";

export async function register(data) {

    const exists = await prisma.user.findFirst({
        where: {
            OR: [
                { login: data.login },
                { email: data.email }
            ]
        }
    });

    if (exists) {
        throw new Error("Користувач вже існує");
    }

    const hash = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
        data: {
            login: data.login,
            email: data.email ?? null,
            password: hash,
            role: data.role ?? "TEACHER"
        }
    });

    const { password, ...safeUser } = user;

return {
    token: generateToken(user),
    user: safeUser
};
}

export async function login(data) {

    const users = await prisma.$queryRaw`SELECT * FROM "User" WHERE "login" = ${data.login} OR "email" = ${data.login} LIMIT 1`;
    const user = Array.isArray(users) ? users[0] : null;

    if (!user)
        throw new Error("Невірний логін або пароль");

    let ok = false;

    if (typeof user.password === "string" && user.password.startsWith("$2")) {
        ok = await bcrypt.compare(data.password, user.password);
    } else {
        ok = user.password === data.password;

        if (ok) {
            const hash = await bcrypt.hash(data.password, 10);
            await prisma.user.update({
                where: { id: user.id },
                data: { password: hash }
            });
        }
    }

    if (!ok)
        throw new Error("Невірний логін або пароль");

    const { password, ...safeUser } = user;

return {
    token: generateToken(user),
    user: safeUser
};
}