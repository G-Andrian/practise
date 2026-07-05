import api from "./api";

export async function getGroups() {

    const token = localStorage.getItem("token");

    const response = await api.get("/groups", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
}

export async function createGroup(data) {

    const token = localStorage.getItem("token");

    const response = await api.post(
        "/groups",
        data,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
}

export async function updateGroup(id, data) {

    const token = localStorage.getItem("token");

    const response = await api.put(`/groups/${id}`, data, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
}

export async function deleteGroup(id) {

    const token = localStorage.getItem("token");

    await api.delete(`/groups/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

}