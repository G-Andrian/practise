import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/login.css";

function Login() {
    const navigate = useNavigate();

    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");

    async function handleLogin(e) {
        e.preventDefault();

        try {
            const response = await api.post("/auth/login", {
                login,
                password
            });

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            navigate("/dashboard");

        } catch {
            alert("Невірний логін або пароль");
        }
    }

    return (
        <div className="login-page">

            <form className="login-form" onSubmit={handleLogin}>

                <h2>Attendance System</h2>

                <input
                    type="text"
                    placeholder="Логін або Email"
                    value={login}
                    onChange={(e) => setLogin(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">
                    Увійти
                </button>

            </form>

        </div>
    );
}

export default Login;