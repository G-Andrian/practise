import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function MainLayout() {

    return (

        <div className="layout">

            <Sidebar />

            <div className="content">

                <Header />

                <Outlet />

            </div>

        </div>

    );

}

export default MainLayout;