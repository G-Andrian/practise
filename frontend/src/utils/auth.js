export function getUser() {
    return JSON.parse(localStorage.getItem("user"));
}

export function isAdmin() {
    return getUser()?.role === "ADMIN";
}

export function isTeacher() {
    return getUser()?.role === "TEACHER";
}
