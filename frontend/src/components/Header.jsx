import { useNavigate } from "react-router-dom";

function Header() {

    const navigate = useNavigate();

    function logout() {

        localStorage.removeItem("token");

        navigate("/");

    }

    return (

        <header className="header">

            <h2>Attendance System</h2>

            <button
                className="btn-danger"
                onClick={logout}
            >
                Вийти
            </button>

        </header>

    );

}

export default Header;