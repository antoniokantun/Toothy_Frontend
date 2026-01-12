export interface Lead {
    idLead: number;
    nombre: string;
    apellido: string;
    correoElectronico: string;
    telefono: string;
    fechaSolicitud: string;
    estado: number;
    notas: string;
    CreatedAt: string;
    UpdatedAt: string;
}

export type LeadEstado = 'Nuevo' | 'Contactado' | 'Convertido' | 'Descartado';

