import { LayoutDashboard, Calendar, Users, ContactRound, Stethoscope, Briefcase, Settings } from "lucide-react";

export interface MenuItem {
    path: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
}

export const menuItems: MenuItem[] = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/leads', label: 'Leads', icon: ContactRound },
    { path: '/citas', label: 'Citas', icon: Calendar },
    { path: '/pacientes', label: 'Pacientes', icon: Users },
    { path: '/odontologos', label: 'Odontólogos', icon: Stethoscope },
    { path: '/tratamientos', label: 'Tratamientos', icon: Briefcase },
    { path: '/configuracion', label: 'Configuración', icon: Settings },
];