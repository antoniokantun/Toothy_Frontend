import { useLeads } from '../hooks/useLeads';
import { LeadList } from '../components/LeadList';
import {LeadDetailModal} from '../components/LeadDetailModal';
import { useState } from 'react';
import { Lead } from '../types/lead';

export const LeadsPage = () => {
    const { leads, loading, isRefetching, refetch } = useLeads();

    const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleViewLead = (lead: Lead) => {
        setSelectedLead(lead);
        setIsModalOpen(true);
    }

    const handleCloseModal = () => {
        setSelectedLead(null);
        setIsModalOpen(false);
    }

    return (
        <div className="animate-fade-in space-y-4">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Leads</h1>
                    <p className="text-gray-500">Gestiona las personas interesadas en tus servicios.</p>
                </div>
            </div>

            <LeadList 
                leads={leads} 
                loading={loading} 
                isRefetching={isRefetching}
                onReload={refetch}
                onViewLead={handleViewLead} 
            />
            <LeadDetailModal 
                lead={selectedLead} 
                visible={isModalOpen} 
                onHide={handleCloseModal} 
            />
        </div>
    );
};