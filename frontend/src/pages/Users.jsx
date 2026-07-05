import { useEffect, useState } from "react";

import {
    getUsers,
    createUser,
    updateUser,
    resetPassword,
    deleteUser
} from "../services/user.service";

import { confirmDelete } from "../utils/confirmDelete";

const currentUser = JSON.parse(localStorage.getItem("user"));

function Users() {

    const [editingId, setEditingId] = useState(null);

    const [users, setUsers] = useState([]);

    const [form, setForm] = useState({
        login: "",
        email: "",
        password: "",
        role: "TEACHER"
    });

    async function load() {
        setUsers(await getUsers());
    }

    useEffect(() => {
        load();
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();

        await createUser(form);

        setForm({
            login: "",
            email: "",
            password: "",
            role: "TEACHER"
        });

        load();
    }

    async function handleDelete(id) {

        const ok = await confirmDelete("цього користувача");

        if (!ok) return;

        await deleteUser(id);

        load();

    }

    async function handleResetPassword(user) {

    const password = prompt(
        `Новий пароль для ${user.login}`
    );

    if (!password) return;

    await resetPassword(
        user.id,
        password
    );

    alert("Пароль успішно змінено");

}

    async function handleUpdate(user) {

    await updateUser(user.id, user);

    setEditingId(null);

    load();

}

    return (

    <div className="page">

        <h1 className="page-title">
            Керівництво
        </h1>

        <form
            className="form-row"
            onSubmit={handleSubmit}
        >

            <input
                placeholder="Логін"
                value={form.login}
                onChange={(e) =>
                    setForm({
                        ...form,
                        login: e.target.value
                    })
                }
            />

            <input
                placeholder="Email"
                value={form.email}
                onChange={(e) =>
                    setForm({
                        ...form,
                        email: e.target.value
                    })
                }
            />

            <input
                type="password"
                placeholder="Пароль"
                value={form.password}
                onChange={(e) =>
                    setForm({
                        ...form,
                        password: e.target.value
                    })
                }
            />

            <select
                value={form.role}
                onChange={(e) =>
                    setForm({
                        ...form,
                        role: e.target.value
                    })
                }
            >

                <option value="TEACHER">
                    Викладач
                </option>

                <option value="ADMIN">
                    Адміністратор
                </option>

            </select>

            <button className="btn-primary">
                Додати
            </button>

        </form>

        <table className="data-table">

            <thead>

                <tr>

                    <th>Логін</th>

                    <th>Email</th>

                    <th>Роль</th>

                    <th>Створено</th>

                    <th></th>

                </tr>

            </thead>

            <tbody>

                {users.map(user => (

                    <tr key={user.id}>

                        <td>

    {editingId === user.id ? (

        <input
            className="edit-input"
            value={user.login}
            onChange={(e) => {

                setUsers(users.map(u =>
                    u.id === user.id
                        ? {
                            ...u,
                            login: e.target.value
                        }
                        : u
                ));

            }}
        />

    ) : (

        user.login

    )}

</td>

                        <td>

    {editingId === user.id ? (

        <input
            className="edit-input"
            value={user.email ?? ""}
            onChange={(e) => {

                setUsers(users.map(u =>
                    u.id === user.id
                        ? {
                            ...u,
                            email: e.target.value
                        }
                        : u
                ));

            }}
        />

    ) : (

        user.email

    )}

</td>

                        <td>

    {editingId === user.id ? (

        <select
            value={user.role}
            onChange={(e) => {

                setUsers(users.map(u =>
                    u.id === user.id
                        ? {
                            ...u,
                            role: e.target.value
                        }
                        : u
                ));

            }}
        >

            <option value="ADMIN">
                ADMIN
            </option>

            <option value="TEACHER">
                TEACHER
            </option>

        </select>

    ) : (

        user.role

    )}

</td>

                        <td>

    {editingId === user.id ? (

        <div className="actions">

            <button
                className="btn btn-blue"
                onClick={() => handleUpdate(user)}
            >
                Зберегти
            </button>

            <button
                className="btn btn-gray"
                onClick={() => {

                    setEditingId(null);

                    load();

                }}
            >
                Скасувати
            </button>

        </div>

    ) : (

        <div className="actions">

            {user.id !== currentUser.id && (

                <>
                    <button
                        className="btn btn-green"
                        onClick={() => setEditingId(user.id)}
                    >
                        Редагувати
                    </button>

                    <button
    className="btn btn-orange"
    onClick={() =>
        handleResetPassword(user)
    }
>
    Пароль
</button>

                    <button
                        className="btn-danger"
                        onClick={() => handleDelete(user.id)}
                    >
                        Видалити
                    </button>
                </>

            )}

        </div>

    )}

</td>

                        <td>

                            {user.id !== currentUser.id && (
    <button
        className="btn-danger"
        onClick={() => handleDelete(user.id)}
    >
        Видалити
    </button>
)}

                        </td>

                    </tr>

                ))}

            </tbody>

        </table>

    </div>

);
}

export default Users;