import { Outlet, useLocation } from "react-router-dom";
import Header from "../../components/layout/Header";
import SideBar from "../../components/layout/SideBar";
import { menuItems } from "../../components/layout/menuItems";
import { useState } from "react";
export default function Layout() {

    const location = useLocation();
    const currentPage = menuItems["MANAGER"]
        .flatMap(group => group.items)
        .find(item => item.path === location.pathname);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

 
    return (
        <div className="flex min-h-screen">

            <SideBar isSidebarOpen={isSidebarOpen}   onClose={() => setIsSidebarOpen(false)}/>

            <div className="flex flex-1 flex-col">

                <Header title={currentPage?.label ?? ""} onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}/>

                <main className="flex-1 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}