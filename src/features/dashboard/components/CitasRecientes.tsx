import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Card } from 'primereact/card';
import { Tag } from 'primereact/tag';

const citasHoy = [
    { id: 1, paciente: 'Juan Pérez', hora: '09:00 AM', tratamiento: 'Limpieza', estado: 'Confirmada' },
    { id: 2, paciente: 'Maria Gomez', hora: '10:30 AM', tratamiento: 'Extracción', estado: 'Pendiente' },
    { id: 3, paciente: 'Carlos Ruiz', hora: '12:00 PM', tratamiento: 'Consulta', estado: 'Completada' },
    { id: 4, paciente: 'Ana Torres', hora: '03:00 PM', tratamiento: 'Ortodoncia', estado: 'Cancelada' },
    { id: 5, paciente: 'Luis Fernández', hora: '04:30 PM', tratamiento: 'Blanqueamiento', estado: 'Confirmada' },
    {id: 6, paciente: 'Sofia Martinez', hora: '05:00 PM', tratamiento: 'Revisión', estado: 'Pendiente' },
];

export const CitasRecientes = () => {

    const statusTemplate = (rowData: { estado: string }) => {
        const getSeverity = (status: string) => {
            switch (status) {
                case 'Confirmada': return 'info';
                case 'Completada': return 'success';
                case 'Pendiente': return 'warning';
                case 'Cancelada': return 'danger';
                default: return null;
            }
        };
        return <Tag value={rowData.estado} severity={getSeverity(rowData.estado)} rounded />;
    };

    return (
        <Card title="Citas de Hoy" className="shadow-sm h-full">
            <DataTable value={citasHoy} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} className="text-sm">
                <Column field="hora" header="Hora" sortable />
                <Column field="paciente" header="Paciente" />
                <Column field="tratamiento" header="Tratamiento" />
                <Column header="Estado" body={statusTemplate} />
            </DataTable>
        </Card>
    );
};