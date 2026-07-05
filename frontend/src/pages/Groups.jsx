import { useEffect, useState } from "react";

import {
    getGroups,
    createGroup,
    deleteGroup,
    updateGroup
} from "../services/group.service";
import { confirmDelete } from "../utils/confirmDelete";

function Groups() {

    const [groups, setGroups] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [name, setName] = useState("");

    const [course, setCourse] = useState("");

    async function loadGroups() {

        const data = await getGroups();

        setGroups(data);

    }

    useEffect(() => {

        loadGroups();

    }, []);

    async function handleCreate(e) {

        e.preventDefault();

        await createGroup({
            name,
            course: Number(course)
        });

        setName("");
        setCourse("");

        loadGroups();

    }

    async function handleDelete(id) {

        const ok = await confirmDelete("цю групу");
        if (!ok) return;

        await deleteGroup(id);

        loadGroups();

    }

    async function handleUpdate(group) {
        await updateGroup(group.id, group);
        setEditingId(null);
        loadGroups();
    }

    return (

        <div className="page">

            <h1 className="page-title">Групи</h1>

            <form className="form" onSubmit={handleCreate}>
                <div className="form-row">
                    <input
                        placeholder="Назва"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        placeholder="Курс"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                    />

                    <button className="btn-primary" type="submit">
                        Додати
                    </button>
                </div>
            </form>

            <hr />

            <table className="data-table">

    <thead>

        <tr>

            <th>Назва</th>

            <th>Курс</th>

            <th>Дії</th>

        </tr>

    </thead>

    <tbody>

        {groups.map(group => (

            <tr key={group.id}>

                <td>{editingId === group.id ? (
                    <input
                        className="edit-input"
                        value={group.name}
                        onChange={(e) => {
                            setGroups(groups.map(g =>
                                g.id === group.id
                                    ? { ...g, name: e.target.value }
                                    : g
                            ));
                        }}
                    />
                ) : (
                    group.name
                )}</td>

                <td>{editingId === group.id ? (
                    <input
                        className="edit-input"
                        type="number"
                        value={group.course}
                        onChange={(e) => {
                            setGroups(groups.map(g =>
                                g.id === group.id
                                    ? { ...g, course: e.target.value }
                                    : g
                            ));
                        }}
                    />
                ) : (
                    group.course
                )}</td>

                <td>
                    {editingId === group.id ? (
                        <div className="actions">
                            <button
                                className="btn btn-blue"
                                onClick={() => handleUpdate(group)}
                            >
                                Зберегти
                            </button>
                            <button
                                className="btn btn-gray"
                                onClick={() => {
                                    setEditingId(null);
                                    loadGroups();
                                }}
                            >
                                Скасувати
                            </button>
                        </div>
                    ) : (
                        <div className="actions">
                            <button
                                className="btn btn-green"
                                onClick={() => setEditingId(group.id)}
                            >
                                Редагувати
                            </button>
                            <button
                                className="btn-danger"
                                onClick={() => handleDelete(group.id)}
                            >
                                Видалити
                            </button>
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

export default Groups;