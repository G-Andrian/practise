import { useEffect, useState } from "react";
import { notifyError, notifySuccess } from "../utils/notifications";
import { confirmDelete } from "../utils/confirmDelete";

import {
    getStudents,
    createStudent,
    deleteStudent,
    updateStudent
} from "../services/student.service";

import { getGroups } from "../services/group.service";

function Students() {

    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [groups, setGroups] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        studentNumber: "",
        email: "",
        groupId: ""
    });

    async function loadData() {

        setStudents(await getStudents());
        setGroups(await getGroups());

    }

    useEffect(() => {

        loadData();

    }, []);

    async function handleSubmit(e) {

        e.preventDefault();

        try {
            await createStudent(form);
            notifySuccess("Студента успішно додано");

            setForm({
                firstName: "",
                lastName: "",
                studentNumber: "",
                email: "",
                groupId: ""
            });

            loadData();
        } catch (error) {
            notifyError(error.response?.data?.message || "Сталася помилка");
        }

    }

    async function handleDelete(id) {

        try {
            const ok = await confirmDelete("цього студента");
            if (!ok) return;

            await deleteStudent(id);
            notifySuccess("Студента успішно видалено");
            loadData();
        } catch (error) {
            notifyError(error.response?.data?.message || "Сталася помилка");
        }

    }

    async function handleUpdate(student) {
        try {
            await updateStudent(student.id, student);
            notifySuccess("Студента оновлено");
            setEditingId(null);
            loadData();
        } catch (error) {
            notifyError(error.response?.data?.message || "Сталася помилка");
        }
    }

    const filteredStudents = students.filter(student => (
        (student.firstName + " " + student.lastName)
            .toLowerCase()
            .includes(search.toLowerCase())
    ));

    return (

        <div className="page">

            <h1 className="page-title">Студенти</h1>

            <form
                className="form-row"
                onSubmit={handleSubmit}
            >

                <input
                    placeholder="Ім'я"
                    value={form.firstName}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            firstName: e.target.value
                        })
                    }
                />

                <input
                    placeholder="Прізвище"
                    value={form.lastName}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            lastName: e.target.value
                        })
                    }
                />

                <input
                    placeholder="Номер студента"
                    value={form.studentNumber}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            studentNumber: e.target.value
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

                <select
                    value={form.groupId}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            groupId: e.target.value
                        })
                    }
                >
                    <option value="">Оберіть групу</option>

                    {groups.map(group => (

                        <option
                            key={group.id}
                            value={group.id}
                        >
                            {group.name}
                        </option>

                    ))}

                </select>

                <button className="btn-primary">
                    Додати
                </button>

            </form>

            <input
                className="search-input"
                placeholder="🔍 Пошук студента..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table className="data-table">

                <thead>

                    <tr>

                        <th>ПІБ</th>
                        <th>Номер</th>
                        <th>Email</th>
                        <th>Група</th>
                        <th>Дії</th>

                    </tr>

                </thead>

                <tbody>

                    {filteredStudents.length === 0 ? (
                        <tr>
                            <td colSpan="5">Немає студентів</td>
                        </tr>
                    ) : (
                        filteredStudents.map(student => (

                            <tr key={student.id}>

                                <td>{editingId === student.id ? (
                                    <div className="edit-name">
                                        <input
                                            className="edit-input"
                                            value={student.firstName}
                                            onChange={(e) => {
                                                setStudents(students.map(s =>
                                                    s.id === student.id
                                                        ? { ...s, firstName: e.target.value }
                                                        : s
                                                ));
                                            }}
                                        />
                                        <input
                                            className="edit-input"
                                            value={student.lastName}
                                            onChange={(e) => {
                                                setStudents(students.map(s =>
                                                    s.id === student.id
                                                        ? { ...s, lastName: e.target.value }
                                                        : s
                                                ));
                                            }}
                                        />
                                    </div>
                                ) : (
                                    `${student.firstName} ${student.lastName}`
                                )}</td>

                                <td>{editingId === student.id ? (
                                    <input
                                        className="edit-input"
                                        value={student.studentNumber}
                                        onChange={(e) => {
                                            setStudents(students.map(s =>
                                                s.id === student.id
                                                    ? { ...s, studentNumber: e.target.value }
                                                    : s
                                            ));
                                        }}
                                    />
                                ) : (
                                    student.studentNumber
                                )}</td>

                                <td>{editingId === student.id ? (
                                    <input
                                        className="edit-input"
                                        value={student.email}
                                        onChange={(e) => {
                                            setStudents(students.map(s =>
                                                s.id === student.id
                                                    ? { ...s, email: e.target.value }
                                                    : s
                                            ));
                                        }}
                                    />
                                ) : (
                                    student.email
                                )}</td>

                                <td>{editingId === student.id ? (
                                    <select
                                        className="edit-input"
                                        value={student.groupId}
                                        onChange={(e) => {
                                            setStudents(students.map(s =>
                                                s.id === student.id
                                                    ? {
                                                        ...s,
                                                        groupId: Number(e.target.value),
                                                        group: groups.find(g => g.id === Number(e.target.value))
                                                    }
                                                    : s
                                            ));
                                        }}
                                    >
                                        {groups.map(group => (
                                            <option
                                                key={group.id}
                                                value={group.id}
                                            >
                                                {group.name}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    student.group.name
                                )}</td>

                                <td>
                                    {editingId === student.id ? (
                                        <div className="actions">
                                            <button
                                                className="btn btn-blue"
                                                onClick={() => handleUpdate(student)}
                                            >
                                                Зберегти
                                            </button>
                                            <button
                                                className="btn btn-gray"
                                                onClick={() => {
                                                    setEditingId(null);
                                                    loadData();
                                                }}
                                            >
                                                Скасувати
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="actions">
                                            <button
                                                className="btn btn-green"
                                                onClick={() => setEditingId(student.id)}
                                            >
                                                Редагувати
                                            </button>
                                            <button
                                                className="btn-danger"
                                                onClick={() => handleDelete(student.id)}
                                            >
                                                Видалити
                                            </button>
                                        </div>
                                    )}
                                </td>

                            </tr>

                        ))
                    )}

                </tbody>

            </table>

        </div>

    );

}

export default Students;