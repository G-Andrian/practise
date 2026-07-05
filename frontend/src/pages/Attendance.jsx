import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import * as attendanceService from "../services/attendance.service";

function Attendance() {

    const { lessonId } = useParams();

    const [students, setStudents] = useState([]);

    async function loadAttendance() {

        const data = await attendanceService.getAttendance(
            lessonId
        );

        setStudents(data);

    }

    useEffect(() => {

        loadAttendance();

    }, []);

    function changeStatus(studentId, status) {

    setStudents(students.map(student =>
        student.studentId === studentId
            ? { ...student, status }
            : student
    ));

}

async function saveAttendance() {

    await attendanceService.saveAttendance(

        students.map(student => ({

            lessonId: Number(lessonId),

            studentId: student.studentId,

            status: student.status

        }))

    );

    await loadAttendance();

}

    return (

        <div className="page">

            <h1>Відвідуваність</h1>

            <table className="table">

                <thead>

                    <tr>
                        <th>Студент</th>
                        <th>Статус</th>
                    </tr>

                </thead>

                <tbody>

                    {students.map(student => (

                        <tr key={student.studentId}>

                            <td>

                                {student.lastName} {student.firstName}

                            </td>

                            <td>

    <select
        value={student.status}
        onChange={(e) =>
            changeStatus(
                student.studentId,
                e.target.value
            )
        }
    >

        <option value="PRESENT">
            Присутній
        </option>

        <option value="ABSENT">
            Відсутній
        </option>

        <option value="LATE">
            Запізнився
        </option>

        <option value="EXCUSED">
            Поважна причина
        </option>

    </select>

</td>

<button
    className="btn btn-blue"
    onClick={saveAttendance}
>
    Зберегти
</button>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default Attendance;