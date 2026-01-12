import { Card } from "primereact/card";
import { estadisticasCard } from "../types/estadisticasCard";


export const EstadisticasCard = ({ titulo, valor, icono: Icon, colorFondo, trend }: estadisticasCard) => {
    return (
        <Card className="shadow-sm border-none">
            <div className="flex justify-between items-center">
                <div>
                    <p className="text-toothy-500 font-medium text-sm uppercase">{titulo}</p>
                    <h3 className="text-2xl font-bold text-toothy-800 mt-1">{valor}</h3>
                    {trend && <span className="text-green-500 text-xs font-semibold">{trend}</span>}
                </div>
                <div className="p-3 rounded-full bg-opacity-10">
                    <Icon className={`w-8 h-8 ${colorFondo}`} />
                </div>
            </div>
        </Card>
    );
};