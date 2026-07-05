import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isAdmin } from "../utils/auth";

import {
    getLessons,
    createLesson,
    updateLesson,
    deleteLesson
} from "../services/lesson.service";
import { confirmDelete } from "../utils/confirmDelete";

import { getGroups } from "../services/group.service";
import { getSubjects } from "../services/subject.service";

function Lessons() {

    const navigate = useNavigate();

    const [lessons, setLessons] = useState([]);
    const [groups, setGroups] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const [lessonDate, setLessonDate] = useState("");
    const [lessonNumber, setLessonNumber] = useState(1);
    const [classroom, setClassroom] = useState("");
    const [groupId, setGroupId] = useState("");
    const [subjectId, setSubjectId] = useState("");

    async function loadData() {

    setLessons(await getLessons());

    if (isAdmin()) {

        setGroups(await getGroups());
        setSubjects(await getSubjects());

    }

}

    useEffect(() => {
        loadData();
    }, []);

    async function handleSubmit(e) {

        e.preventDefault();

        await createLesson({
            lessonDate,
            lessonNumber,
            classroom,
            groupId,
            subjectId
        });

        setLessonDate("");
        setLessonNumber(1);
        setClassroom("");

        loadData();

    }

    async function handleDelete(id) {

        const ok = await confirmDelete("цього заняття");
        if (!ok) return;

        await deleteLesson(id);

        loadData();

    }

    async function handleUpdate(lesson) {
        await updateLesson(lesson.id, lesson);
        setEditingId(null);
        loadData();
    }

    return (
        <div className="page">

            <h1 className="page-title">Заняття</h1>

            {isAdmin() && (

            <form className="form-row" onSubmit={handleSubmit}>

                <input
                    type="date"
                    value={lessonDate}
                    onChange={(e) => setLessonDate(e.target.value)}
                    required
                />

                <input
                    type="number"
                    min="1"
                    max="8"
                    value={lessonNumber}
                    onChange={(e) => setLessonNumber(e.target.value)}
                />

                <input
                    placeholder="Аудиторія"
                    value={classroom}
                    onChange={(e) => setClassroom(e.target.value)}
                />

                <select
                    value={groupId}
                    onChange={(e) => setGroupId(e.target.value)}
                    required
                >
                    <option value="">Група</option>

                    {groups.map(group => (
                        <option
                            key={group.id}
                            value={group.id}
                        >
                            {group.name}
                        </option>
                    ))}

                </select>

                <select
                    value={subjectId}
                    onChange={(e) => setSubjectId(e.target.value)}
                    required
                >
                    <option value="">Предмет</option>

                    {subjects.map(subject => (
                        <option
                            key={subject.id}
                            value={subject.id}
                        >
                            {subject.name}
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

                        <th>Дата</th>
                        <th>Пара</th>
                        <th>Предмет</th>
                        <th>Група</th>
                        <th>Аудиторія</th>
                        <th></th>

                    </tr>

                </thead>

                <tbody>

                    {lessons.map(lesson => (

                        <tr key={lesson.id}>

                            <td>{editingId === lesson.id ? (
                                <input
                                    className="edit-input"
                                    type="date"
                                    value={lesson.lessonDate?.slice(0, 10) || ""}
                                    onChange={(e) => {
                                        setLessons(lessons.map(l =>
                                            l.id === lesson.id
                                                ? { ...l, lessonDate: e.target.value }
                                                : l
                                        ));
                                    }}
                                />
                            ) : (
                                new Date(lesson.lessonDate).toLocaleDateString()
                            )}</td>

                            <td>{editingId === lesson.id ? (
                                <input
                                    className="edit-input"
                                    type="number"
                                    value={lesson.lessonNumber}
                                    onChange={(e) => {
                                        setLessons(lessons.map(l =>
                                            l.id === lesson.id
                                                ? { ...l, lessonNumber: e.target.value }
                                                : l
                                        ));
                                    }}
                                />
                            ) : (
                                lesson.lessonNumber
                            )}</td>

                            <td>{editingId === lesson.id ? (
                                <select
                                    className="edit-input"
                                    value={lesson.subjectId}
                                    onChange={(e) => {
                                        setLessons(lessons.map(l =>
                                            l.id === lesson.id
                                                ? {
                                                    ...l,
                                                    subjectId: Number(e.target.value),
                                                    subject: subjects.find(s => s.id === Number(e.target.value))
                                                }
                                                : l
                                        ));
                                    }}
                                >
                                    {subjects.map(subject => (
                                        <option key={subject.id} value={subject.id}>
                                            {subject.name}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                lesson.subject.name
                            )}</td>

                            <td>{editingId === lesson.id ? (
                                <select
                                    className="edit-input"
                                    value={lesson.groupId}
                                    onChange={(e) => {
                                        setLessons(lessons.map(l =>
                                            l.id === lesson.id
                                                ? {
                                                    ...l,
                                                    groupId: Number(e.target.value),
                                                    group: groups.find(g => g.id === Number(e.target.value))
                                                }
                                                : l
                                        ));
                                    }}
                                >
                                    {groups.map(group => (
                                        <option key={group.id} value={group.id}>
                                            {group.name}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                lesson.group.name
                            )}</td>

                            <td>{editingId === lesson.id ? (
                                <input
                                    className="edit-input"
                                    value={lesson.classroom}
                                    onChange={(e) => {
                                        setLessons(lessons.map(l =>
                                            l.id === lesson.id
                                                ? { ...l, classroom: e.target.value }
                                                : l
                                        ));
                                    }}
                                />
                            ) : (
                                lesson.classroom
                            )}</td>

                            <td>
                                {editingId === lesson.id ? (
                                    <div className="actions">
                                        <button
                                            className="btn btn-blue"
                                            onClick={() => handleUpdate(lesson)}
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

    {isAdmin() && (

        <button
            className="btn btn-green"
            onClick={() => setEditingId(lesson.id)}
        >
            Редагувати
        </button>

    )}

    <button
        className="btn btn-blue"
        onClick={() =>
            navigate(`/attendance/${lesson.id}`)
        }
    >
        Відвідуваність
    </button>

    {isAdmin() && (

        <button
            className="btn-danger"
            onClick={() =>
                handleDelete(lesson.id)
            }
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

export default Lessons;