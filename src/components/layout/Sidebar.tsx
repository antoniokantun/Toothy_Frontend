import { NavLink } from "react-router-dom";
import { LogOut } from "lucide-react";
import { menuItems } from "../../utils/menuItems";

export const Sidebar = () => {

    return (
        <aside className="w-64 border-r border-gray-200 hidden md:flex flex-col transition-all duration-300">
            <div className="h-16 flex item-center justify-center border-b border-gray-100">
                <h1 className="text-toothy-500 text-2xl font-bold flex items-center gap-2">
                    Toothy
                </h1>
            </div>
            <nav className="flex-1 py-4 px-3 space-y-1">
                {menuItems.map((item) => (
                    <NavLink
                    key= {item.path} 
                    to={item.path} 
                    className={
                        ({isActive}) => `flex item-center gap-3 px-3 py-3 rounded-lg font-medium text-md transition-colors
                        ${isActive ? 'bg-toothy-500 text-toothy-100' : 'text-toothy-500 hover:bg-toothy-500 hover:text-toothy-200'}`
                    } >
                        <item.icon />
                        {item.label}
                    </NavLink>
                ))}
            </nav>
            <div className="p-4 border-t border-gray-100">
                <button className="flex bg-toothy-500 items-center justify-center text-toothy-100 gap-3 px-3 py-2 w-full text-md font-semibold transition delay-150 duration-300 hover:bg-toothy-900 ease-in-out hover:-translate-y-1 hover:scale-110 rounded-lg ">
                    <LogOut />
                Cerrar sesión
                </button>
            </div>
        </aside>
    );
};
