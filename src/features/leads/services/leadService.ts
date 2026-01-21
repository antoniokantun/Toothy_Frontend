import api from '../../../services/api';
import { Lead } from '../types/lead';

export const getLeads = async (): Promise<Lead[]> => {
    const {data} = await api.get<Lead[]>('/leads');
    return data;
};
