import api from "./api";

function getHeaders() {
    return {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    };
}

export async function getStudents() {
    const response = await api.get("/students", getHeaders());
    return response.data;
}

export async function createStudent(data) {
    const response = await api.post(
        "/students",
        data,
        getHeaders()
    );

    return response.data;
}

export async function updateStudent(id, data) {
    const response = await api.put(`/students/${id}`, data, getHeaders());
    return response.data;
}

export async function deleteStudent(id) {
    await api.delete(`/students/${id}`, getHeaders());
}