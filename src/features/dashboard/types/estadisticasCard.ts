import { LucideIcon } from "lucide-react";

export interface estadisticasCard {
    titulo: string;
    valor: number | string;
    icono: LucideIcon;
    colorFondo: string;
    trend?:string;
}