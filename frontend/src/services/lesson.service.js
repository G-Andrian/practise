import api from "./api";

export async function getLessons() {
    const response = await api.get("/lessons");
    return response.data;
}

export async function createLesson(data) {
    const response = await api.post("/lessons", data);
    return response.data;
}

export async function updateLesson(id, data) {
    const response = await api.put(`/lessons/${id}`, data);
    return response.data;
}

export async function deleteLesson(id) {
    await api.delete(`/lessons/${id}`);
}