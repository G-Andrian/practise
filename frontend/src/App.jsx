import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";
import Groups from "./pages/Groups";
import Students from "./pages/Students";
import Subjects from "./pages/Subjects";
import Attendance from "./pages/Attendance";
import Lessons from "./pages/Lessons";
import Reports from "./pages/Reports";
import Users from "./pages/Users";

import MainLayout from "./layouts/MainLayout";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route element={<MainLayout />}>

                <Route

    path="/users"

    element={<Users />}

/>

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/groups"
                        element={<Groups />}
                    />

                    <Route
                        path="/students"
                        element={<Students />}
                    />

                    <Route
                        path="/subjects"
                        element={<Subjects />}
                    />

                    <Route
                        path="/lessons"
                        element={<Lessons />}
                    />

                    <Route
                        path="/attendance/:lessonId"
                        element={<Attendance />}
                    />

                    <Route
    path="/reports"
    element={<Reports />}
/>

                </Route>

            </Routes>

        </BrowserRouter>

    );

}

export default App;