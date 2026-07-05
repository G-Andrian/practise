import {
    getAllUsers,
    getTeachers as getTeachersService,
    createUser,
    updateUser,
    resetPassword,
    deleteUser
} from "../services/user.service.js";

export async function getAll(req, res) {

    try {

        const users = await getAllUsers();

        res.json(users);

    } catch (error) {

    console.error(error);

    res.status(500).json({
        message: error.message
    });

}

}

export async function getTeachers(req, res) {

    try {

        const teachers = await getTeachersService();

        res.json(teachers);

    } catch {

        res.status(500).json({
            message: "Помилка отримання викладачів"
        });

    }

}

export async function reset(req, res) {

    try {

        await resetPassword(
            req.params.id,
            req.body.password
        );

        res.json({
            message: "Пароль оновлено"
        });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

}

export async function create(req, res) {

    try {

        const user = await createUser(req.body);

        res.status(201).json(user);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

}

export async function update(req, res) {

    try {

        const user = await updateUser(
            req.params.id,
            req.body
        );

        res.json(user);

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

}

export async function remove(req, res) {

    try {

        await deleteUser(req.params.id);

        res.json({
            message: "Користувача видалено"
        });

    } catch {

        res.status(400).json({
            message: "Помилка видалення"
        });

    }

}