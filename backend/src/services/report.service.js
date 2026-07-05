import prisma from "../config/prisma.js";

export async function getGroupReport(groupId, dateFrom, dateTo, user) {

    if (user.role === "TEACHER") {
        const hasAccess = await prisma.subject.findFirst({
            where: {
                teacherId: user.id,
                lessons: {
                    some: {
                        groupId: Number(groupId)
                    }
                }
            }
        });

        if (!hasAccess) {
            throw new Error("Недостатньо прав");
        }
    }

    const students = await prisma.student.findMany({
        where: {
            groupId: Number(groupId)
        }
    });

    const report = [];

    for (const student of students) {

        const lessonDateFilter = {};
        if (dateFrom) lessonDateFilter.gte = new Date(dateFrom);
        if (dateTo) lessonDateFilter.lte = new Date(dateTo);

        const baseWhere = {
            studentId: student.id,
            status: "PRESENT"
        };
        if (dateFrom || dateTo) baseWhere.lesson = { lessonDate: lessonDateFilter };

        const present = await prisma.attendance.count({
            where: baseWhere
        });

        const absentWhere = { studentId: student.id, status: "ABSENT" };
        if (dateFrom || dateTo) absentWhere.lesson = { lessonDate: lessonDateFilter };
        const absent = await prisma.attendance.count({ where: absentWhere });

        const lateWhere = { studentId: student.id, status: "LATE" };
        if (dateFrom || dateTo) lateWhere.lesson = { lessonDate: lessonDateFilter };
        const late = await prisma.attendance.count({ where: lateWhere });

        const excusedWhere = { studentId: student.id, status: "EXCUSED" };
        if (dateFrom || dateTo) excusedWhere.lesson = { lessonDate: lessonDateFilter };
        const excused = await prisma.attendance.count({ where: excusedWhere });

        const total =
            present +
            absent +
            late +
            excused;

        report.push({

            student:
                student.lastName +
                " " +
                student.firstName,

            present,
            absent,
            late,
            excused,

            percent:
                total === 0
                    ? 0
                    : Math.round(
                          (present / total) * 100
                      )

        });

    }

    return report;

}