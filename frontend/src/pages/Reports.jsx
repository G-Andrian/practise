import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import font from "../fonts/Roboto-Regular-normal";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { getGroups } from "../services/group.service";
import { getGroupReport } from "../services/report.service";
import AttendanceChart from "../components/AttendanceChart";

function Reports() {

    const [groups, setGroups] = useState([]);
    const [groupId, setGroupId] = useState("");
    const [dateFrom, setDateFrom] = useState("");
    const [dateTo, setDateTo] = useState("");
    const [report, setReport] = useState([]);

    useEffect(() => {
        const today = new Date();
        const firstDay = new Date(
            today.getFullYear(),
            today.getMonth(),
            1
        );
        setDateFrom(firstDay.toISOString().split("T")[0]);
        setDateTo(today.toISOString().split("T")[0]);
        loadGroups();
    }, []);

    async function loadGroups() {
        const data = await getGroups();
        setGroups(data);
    }

    async function loadReport() {
        if (!groupId) return;
        const data = await getGroupReport(groupId, dateFrom, dateTo);
        setReport(data);
    }

    function exportPDF() {
        const doc = new jsPDF();
        doc.addFileToVFS("Roboto-Regular.ttf", font);
        doc.addFont("Roboto-Regular.ttf", "Roboto", "normal");
        doc.setFont("Roboto", "normal");
        doc.setFontSize(18);
        doc.text("Звіт відвідуваності", 14, 18);
        autoTable(doc, {
            startY: 30,
            head: [[
                "Студент",
                "Присутній",
                "Відсутній",
                "Запізнився",
                "Поважна причина",
                "%"
            ]],
            body: report.map(student => [
                student.student,
                student.present,
                student.absent,
                student.late,
                student.excused,
                student.percent + "%"
            ]),
            styles: {
                font: "Roboto",
                fontStyle: "normal"
            },
            headStyles: {
                font: "Roboto",
                fontStyle: "normal"
            },
            bodyStyles: {
                font: "Roboto",
                fontStyle: "normal"
            }
        });
        doc.save("Attendance_Report.pdf");
    }

    function exportExcel() {
        const rows = report.map(student => ({
            "Студент": student.student,
            "Присутній": student.present,
            "Відсутній": student.absent,
            "Запізнився": student.late,
            "Поважна причина": student.excused,
            "Відвідуваність (%)": student.percent
        }));
        const worksheet = XLSX.utils.json_to_sheet(rows);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Звіт"
        );
        const excelBuffer = XLSX.write(workbook, {
            bookType: "xlsx",
            type: "array"
        });
        const file = new Blob(
            [excelBuffer],
            {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            }
        );
        saveAs(file, "Attendance_Report.xlsx");
    }

    return (
        <div>

            <h1>Звіт по групі</h1>

            <div className="toolbar">
                <select
                    value={groupId}
                    onChange={(e) => setGroupId(e.target.value)}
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
                <label style={{display: 'flex', alignItems: 'center', gap: 8}}>
                    Від:
                    <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
                </label>
                <label style={{display: 'flex', alignItems: 'center', gap: 8}}>
                    До:
                    <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
                </label>
                <button
                    className="btn btn-blue"
                    onClick={loadReport}
                >
                    Показати звіт
                </button>
                <button
                    className="btn btn-green"
                    onClick={exportPDF}
                >
                    PDF
                </button>
                <button
                    className="btn btn-green"
                    onClick={exportExcel}
                >
                    Excel
                </button>
            </div>

            <div className="report-dashboard">
                <AttendanceChart report={report} />
                <div className="summary-card">
                    <h2>Загальна статистика</h2>
                    <p>
                        Присутні:
                        {
                            report.reduce(
                                (sum, s) => sum + s.present,
                                0
                            )
                        }
                    </p>
                    <p>
                        Відсутні:
                        {
                            report.reduce(
                                (sum, s) => sum + s.absent,
                                0
                            )
                        }
                    </p>
                    <p>
                        Запізнилися:
                        {
                            report.reduce(
                                (sum, s) => sum + s.late,
                                0
                            )
                        }
                    </p>
                    <p>
                        Поважна причина:
                        {
                            report.reduce(
                                (sum, s) => sum + s.excused,
                                0
                            )
                        }
                    </p>
                </div>
            </div>

            <table className="table">
                <thead>
                    <tr>
                        <th>Студент</th>
                        <th>✅ Присутній</th>
                        <th>❌ Відсутній</th>
                        <th>🟡 Запізнився</th>
                        <th>📄 Поважна</th>
                        <th>%</th>
                    </tr>
                </thead>
                <tbody>
                    {report.map(student => (
                        <tr key={student.student}>
                            <td>{student.student}</td>
                            <td>{student.present}</td>
                            <td>{student.absent}</td>
                            <td>{student.late}</td>
                            <td>{student.excused}</td>
                            <td>
                                <span
                                    className={
                                        student.percent >= 90
                                            ? "percent green"
                                            : student.percent >= 70
                                            ? "percent orange"
                                            : "percent red"
                                    }
                                >
                                    {student.percent}%
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default Reports;