import { useEffect, useState } from "react";
import {
    getSubjects,
    createSubject,
    deleteSubject,
    updateSubject
} from "../services/subject.service";
import { getTeachers } from "../services/user.service";
import { confirmDelete } from "../utils/confirmDelete";
import { isAdmin } from "../utils/auth";

function Subjects() {

    const [subjects, setSubjects] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        name: "",
        teacherId: ""
    });

    async function load() {
        setSubjects(await getSubjects());
        if (isAdmin()) {
            setTeachers(await getTeachers());
        }
    }

    useEffect(() => {
        load();
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();

        await createSubject(form);

        setForm({
            name: "",
            teacherId: ""
        });

        load();
    }

    async function handleDelete(id) {
        const ok = await confirmDelete("цей предмет");
        if (!ok) return;

        await deleteSubject(id);
        load();
    }

    async function handleUpdate(subject) {
        await updateSubject(subject.id, subject);
        setEditingId(null);
        load();
    }

    return (
        <div className="page">

            <h1 className="page-title">Предмети</h1>

            {isAdmin() && (
                <form
                    className="form-row"
                    onSubmit={handleSubmit}
                >

                    <input
                        placeholder="Назва предмета"
                        value={form.name}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                name: e.target.value
                            })
                        }
                    />

                    <select
                        value={form.teacherId}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                teacherId: Number(e.target.value)
                            })
                        }
                    >
                        <option value="">
                            Оберіть викладача
                        </option>
                        {teachers.map(teacher => (
                            <option
                                key={teacher.id}
                                value={teacher.id}
                            >
                                {teacher.login}
                            </option>
                        ))}
                    </select>

                    <button className="btn-primary">
                        Додати
                    </button>

                </form>
            )}

            <table className="data-table">

                <thead>

                    <tr>

                        <th>Назва</th>

                        <th>Викладач</th>

                        <th></th>

                    </tr>

                </thead>

                <tbody>

                    {subjects.map(subject => (

                        <tr key={subject.id}>

                            <td>{editingId === subject.id ? (
                                <input
                                    className="edit-input"
                                    value={subject.name}
                                    onChange={(e) => {
                                        setSubjects(subjects.map(s =>
                                            s.id === subject.id
                                                ? { ...s, name: e.target.value }
                                                : s
                                        ));
                                    }}
                                />
                            ) : (
                                subject.name
                            )}</td>

                            <td>{editingId === subject.id ? (
                                <select
                                    value={subject.teacherId}
                                    onChange={(e) => {
                                        setSubjects(subjects.map(s =>
                                            s.id === subject.id
                                                ? {
                                                    ...s,
                                                    teacherId: Number(e.target.value),
                                                    teacher: teachers.find(
                                                        t => t.id === Number(e.target.value)
                                                    )
                                                }
                                                : s
                                        ));
                                    }}
                                >
                                    {teachers.map(teacher => (
                                        <option
                                            key={teacher.id}
                                            value={teacher.id}
                                        >
                                            {teacher.login}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                subject.teacher.login
                            )}</td>

                            <td>
                                {editingId === subject.id ? (
                                    <div className="actions">
                                        <button
                                            className="btn btn-blue"
                                            onClick={() => handleUpdate(subject)}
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
                                        {isAdmin() && (
                                            <button
                                                className="btn btn-green"
                                                onClick={() => setEditingId(subject.id)}
                                            >
                                                Редагувати
                                            </button>
                                        )}
                                        {isAdmin() && (
                                            <button
                                                className="btn-danger"
                                                onClick={() => handleDelete(subject.id)}
                                            >
                                                Видалити
                                            </button>
                                        )}
                                    </div>
                                )}
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default Subjects;