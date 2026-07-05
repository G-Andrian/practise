import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function StudentsChart({ data }) {
    const chartData = {
        labels: data.map(group => group.name),
        datasets: [
            {
                label: "Кількість студентів",
                data: data.map(group => group.students),
                backgroundColor: "#3b82f6",
                borderRadius: 8
            }
        ]
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: false
            },
            title: {
                display: true,
                text: "Студенти по групах",
                font: {
                    size: 20
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    stepSize: 1
                }
            }
        }
    };

    return (
        <div
            className="card"
            style={{
                marginTop: "30px"
            }}
        >
            <Bar
                data={chartData}
                options={options}
            />
        </div>
    );
}

export default StudentsChart;