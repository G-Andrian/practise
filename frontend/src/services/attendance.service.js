import api from "./api";

export async function getAttendance(lessonId) {
    const response = await api.get(`/attendance/${lessonId}`);
    return response.data;
}

export async function saveAttendance(data) {
    const response = await api.post("/attendance", data);
    return response.data;
}