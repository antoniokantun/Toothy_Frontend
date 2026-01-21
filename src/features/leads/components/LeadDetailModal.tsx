import{Lead }from "../types/lead";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { formatDate } from "../../../utils/formatDate";
import { DetailItem } from "../../../components/ui/DetailItem";

interface Props {
    lead: Lead | null;
    visible: boolean;
    onHide: () => void;
    onConvert?: (lead: Lead) => void;
}

export const LeadDetailModal = ({lead, visible, onHide, onConvert}: Props) => {

    if (!lead) return null;

    const modalFooter = (
        <div className="flex gap-2 pt-4 justify-between mt-4">
            <Button label="Cerrar" variant="success" onClick={onHide} />
            <Button label="Convertir a paciente" variant="info" icon="pi pi-check" onClick={() => onConvert && onConvert(lead)} />
        </div>
    );

    

    return ( 
        <Modal 
            header="Detalles del lead" 
            visible={visible} 
            onHide={onHide}
            footer={modalFooter}
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <DetailItem label="Nombre completo" value={`${lead.nombre} ${lead.apellido}`} />
                <DetailItem label="Fecha de solicitud" value={formatDate(lead.fechaSolicitud)} />
                
                <DetailItem label="Correo electrónico" value={lead.correoElectronico} />
                <DetailItem label="Teléfono" value={lead.telefono} />
                
                <div className="md:col-span-2 bg-gray-50 p-3 rounded-lg border border-gray-100">
                    <span className="text-sm text-gray-500 font-medium block mb-1">Notas / Motivo:</span>
                    <p className="text-gray-700 italic">"{lead.notas}"</p>
                </div>
            </div>
        </Modal>
    );
};