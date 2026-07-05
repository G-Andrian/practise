import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

function AttendanceChart({ report }) {

    let present = 0;
    let absent = 0;
    let late = 0;
    let excused = 0;

    report.forEach(student => {

        present += student.present;
        absent += student.absent;
        late += student.late;
        excused += student.excused;

    });

    const data = {
        labels: [
            "Присутні",
            "Відсутні",
            "Запізнилися",
            "Поважна причина"
        ],
        datasets: [
            {
                data: [
                    present,
                    absent,
                    late,
                    excused
                ],
                backgroundColor: [
                    "#22c55e",
                    "#ef4444",
                    "#f59e0b",
                    "#3b82f6"
                ]
            }
        ]
    };

    return (

        <div
            style={{
                width: 450,
                margin: "40px auto"
            }}
        >

            <Pie data={data} />

        </div>

    );

}

export default AttendanceChart;