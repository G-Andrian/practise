import { useEffect, useState } from "react";
import api from "../services/api";
import StudentsChart from "../components/StudentsChart";
import CountUp from "../components/CountUp";

function Dashboard() {

    const [stats, setStats] = useState({
        groups: 0,
        students: 0,
        subjects: 0,
        lessons: 0
    });
    const [groupStats, setGroupStats] = useState([]);

    useEffect(() => {
        loadDashboard();
    }, []);

    async function loadDashboard() {
        const response = await api.get("/dashboard");
        setStats(response.data);
        setGroupStats(response.data.groupStats || []);
    }

    return (

        <div>

            <h1>Dashboard</h1>

            <div className="cards">

                <div className="card">
                    <h3>👥 Групи</h3>
                    <h2><CountUp end={stats.groups} /></h2>
                </div>

                <div className="card">
                    <h3>🎓 Студенти</h3>
                    <h2><CountUp end={stats.students} /></h2>
                </div>

                <div className="card">
                    <h3>📚 Предмети</h3>
                    <h2><CountUp end={stats.subjects} /></h2>
                </div>

                <div className="card">
                    <h3>📅 Заняття</h3>
                    <h2><CountUp end={stats.lessons} /></h2>
                </div>

            </div>

            <StudentsChart data={groupStats} />

        </div>

    );
}

export default Dashboard;