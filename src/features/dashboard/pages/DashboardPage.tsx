import { Users,Calendar,Activity,DollarSign } from "lucide-react";
import {EstadisticasCard}  from "../components/EstadisticasCard";
import { CitasRecientes } from "../components/CitasRecientes";
import { IngresosChart } from "../components/IngresosChart";

export const DashboardPage = () => {
  return(
    <div className="space-y-6 animate-fade-in">
        <div>
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-500">Bienvenido de nuevo, Dr. Toothy</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <EstadisticasCard
                titulo="Pacientes totales"
                valor="1,245"
                icono={Users}
                colorFondo="text-blue-500"
                trend="+5% desde el mes pasado"
            />
            <EstadisticasCard 
                titulo="Citas Hoy" 
                valor="8" 
                icono={Calendar} 
                colorFondo="text-purple-500" 
                trend="3 pendientes"
            />
            <EstadisticasCard
                titulo="Ingresos (Mes)" 
                valor="$45,200" 
                icono={DollarSign} 
                colorFondo="text-green-500" 
                trend="+8% vs mes anterior"
            />
            <EstadisticasCard
                titulo="Leads Nuevos" 
                valor="15" 
                icono={Activity} 
                colorFondo="text-orange-500" 
                trend="5 por contactar"
            />
        </div>
        <div className="w-full">
        <CitasRecientes />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IngresosChart />
        <div className="bg-white p-4 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Pacientes por Mes</h3>
          <p className="text-gray-500">Próxima gráfica aquí</p>
        </div>
      </div>
    </div>
  );
};
