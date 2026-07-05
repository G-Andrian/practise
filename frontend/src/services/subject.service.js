import api from "./api";

function headers() {
    return {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    };
}

export async function getSubjects() {
    const response = await api.get("/subjects", headers());
    return response.data;
}

export async function createSubject(data) {
    const response = await api.post("/subjects", data, headers());
    return response.data;
}

export async function updateSubject(id, data) {
    const response = await api.put(`/subjects/${id}`, data, headers());
    return response.data;
}

export async function deleteSubject(id) {
    await api.delete(`/subjects/${id}`, headers());
}