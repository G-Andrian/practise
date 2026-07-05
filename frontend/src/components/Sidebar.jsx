import { NavLink } from "react-router-dom";
import { isAdmin, isTeacher } from "../utils/auth";

function Sidebar() {
    return (
        <div className="sidebar">
            <h2>Attendance</h2>
            <NavLink to="/dashboard">
                Dashboard
            </NavLink>
            {isAdmin() && (
                <NavLink to="/users">
                    Користувачі
                </NavLink>
            )}
            {isAdmin() && (
                <>
                    <NavLink to="/groups">
                        Групи
                    </NavLink>
                    <NavLink to="/students">
                        Студенти
                    </NavLink>
                    <NavLink to="/subjects">
                        Предмети
                    </NavLink>
                    <NavLink to="/lessons">
                        Заняття
                    </NavLink>
                    <NavLink to="/reports">
                        Звіти
                    </NavLink>
                </>
            )}
            {isTeacher() && (
                <>
                    <NavLink to="/subjects">
    Мої предмети
</NavLink>

<NavLink to="/lessons">
    Мої заняття
</NavLink>
                    <NavLink to="/reports">
                        Мої звіти
                    </NavLink>
                </>
            )}
        </div>
    );
}

export default Sidebar;