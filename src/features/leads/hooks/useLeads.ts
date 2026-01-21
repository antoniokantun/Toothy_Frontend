import { useCallback, useEffect, useState } from 'react';
import { Lead } from '../types/lead';
import { getLeads } from '../services/leadService';


export const useLeads = () => {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [isRefetching, setIsRefetching] = useState<boolean>(false);

    const fetchLeads = useCallback(async (isBackground = false) =>{
        if (!isBackground) {
            setLoading(true);
        } else {
            setIsRefetching(true);   
        }

        try {
            const data = await getLeads();
            setLeads(data);
            setError(null);
        } catch (err) {
            const errorMessage = 'Error al obtener los leads.';
            setError(errorMessage);
            console.error(err);
        } finally {
            
            setLoading(false);
            setIsRefetching(false);
        }
    }, []);

    useEffect(() => {
        fetchLeads();
        const intervalId = setInterval(() => {
            fetchLeads(true);
        }, 15000);
        return () => clearInterval(intervalId);
    },[fetchLeads] );

    return { leads, error, loading, isRefetching, refetch: () => fetchLeads(false) };
}; 