import { Lead} from '../types/lead';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';
import { Button } from '../../../components/ui/Button';
import { formatDate } from '../../../utils/formatDate';

interface LeadListProps {
    leads: Lead[];
    loading: boolean;
    isRefetching?: boolean;
    onReload: () => void;
    onViewLead: (lead: Lead) => void;
}

export const LeadList = ({ leads, loading, isRefetching, onReload, onViewLead }: LeadListProps) => {

    const fechaTemplate = (rowData: Lead) => {
        return formatDate(rowData.fechaSolicitud);
    }

    const estadoTemplate = (rowData: Lead) => {
        const getSeverity = (estado: string) => {
            switch (estado) {
                case "Nuevo": return 'info'; 
                case "Contactado": return 'warning';
                case "Convertido": return 'success';
                case "Descartado": return 'danger';
                default: return null;
            }
        };

        return <Tag value={rowData.estado} severity={getSeverity(rowData.estado)} rounded />;
    };


    const accionesTemplate = (rowData: Lead) => {
        return (
            <div className="flex gap-2">
                <Button 
                    label="Ver" 
                    icon="pi pi-eye" 
                    className="p-button-text p-button-sm"
                    onClick={() => onViewLead(rowData)}
                />
            </div>
        );
    };

    return (
        <div className="card bg-white shadow-sm rounded-lg p-4">
            {isRefetching && (
                <div className='absolute top-0 left-0 w-full h-1 bg-blue-100 overflow-hidden rounded=t-lg z-10'>
                    <div className='h-full w-full bg-blue-500 animate-pulse origin-left'></div>
                </div>
            )}
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h3 className="text-xl font-semibold text-gray-700">Listado de Prospectos</h3>
                    {isRefetching && <span className='text-xs text-gray-400 italic'>Actualizando...</span>}
                </div>
                
                <Button 
                    icon={`pi ${isRefetching ? 'pi-spin pi-spinner' : 'pi-refresh'}`} 
                    onClick={onReload} 
                    variant="info"
                    className="text-gray-500"
                    label="Actualizar lista"
                />
            </div>

            <DataTable 
                value={leads} 
                loading={loading} 
                paginator 
                rows={10} 
                rowsPerPageOptions={[5, 10, 25]}
                emptyMessage="No se encontraron leads registrados."
                className="p-datatable-sm"
                stripedRows
            >
                <Column field="idLead" header="ID" sortable style={{ width: '50px' }} />
                <Column 
                    header="Fecha" 
                    body={fechaTemplate} 
                    sortable 
                    field="fechaSolicitud" 
                />
                <Column 
                    header="Nombre Completo" 
                    body={(r: Lead) => `${r.nombre} ${r.apellido}`} 
                    sortable 
                    field="nombre"
                />
                <Column field="correoElectronico" header="Correo" />
                <Column field="telefono" header="Teléfono" />
                <Column header="Estado" body={estadoTemplate} sortable field="estado" />
                <Column header="Acciones" body={accionesTemplate} />
            </DataTable>
        </div>
    );
};