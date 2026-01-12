import {Navbar} from "../components/layout/Navbar";
import {Sidebar} from "../components/layout/Sidebar";
import { Outlet } from "react-router-dom";

export const AppLayout = () => {
  return (
    <div className="flex h-screen bg-toothy-100 overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
            <Navbar />
            <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 scroll-smooth">
                <div className="container mx-auto max-w-7xl">
                    <Outlet />
                </div>
            </main>
        </div>
    </div>
  );
};
