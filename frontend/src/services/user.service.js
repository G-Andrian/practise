import api from "./api";

export async function getUsers() {
    const response = await api.get("/users");
    return response.data;
}

export async function getTeachers() {
    const response = await api.get("/users/teachers");
    return response.data;
}

export async function createUser(data) {
    const response = await api.post("/users", data);
    return response.data;
}

export async function deleteUser(id) {
    await api.delete(`/users/${id}`);
}

export async function updateUser(id, data) {

    const response = await api.put(
        `/users/${id}`,
        data
    );

    return response.data;

}

export async function resetPassword(id, password) {

    await api.patch(
        `/users/${id}/password`,
        {
            password
        }
    );

}