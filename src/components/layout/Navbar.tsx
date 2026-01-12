import { Avatar } from "primereact/avatar";
import { Menu } from "lucide-react";

export const Navbar = () => {
    return (
        <header className="flex h-16 bg-toothy-100 border-b border-gray-200 items-center justify-between px-6">
            <button className="md:hidden p-2 text-toothy-500 hover:bg-toothy-300 rounded-lg">
                <Menu size={24} />
            </button>
            <div className="hidden md:block">
                <h2 className="text-toothy-500 text-lg font-semibold">Sistema de gestion de pacientes</h2>
            </div>
            <div className="flex items-center gap-3">
                <div className="text-right hidden md:block">
                    <p className="text-sm font-semibold text-toothy-500">Dr. Antonio Kantun</p>
                    <p className="text-xs text-toothy-500">Administrator</p>
                </div>
                <Avatar
                label="AK"
                size="large"
                shape="circle"
                className="cursor-pointer"
                style={{ backgroundColor: 'var(--color-toothy-400)', color: 'var(--color-toothy-100)', fontWeight: 'bold' }}
                />
            </div>
        </header>
    );
};