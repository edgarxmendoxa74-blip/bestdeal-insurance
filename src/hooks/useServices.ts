import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { Service } from '../types/services';

export function useServices() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchServices();
    }, []);

    async function fetchServices() {
        try {
            setLoading(true);
            setError(null);

            const { data, error: fetchError } = await supabase
                .from('services')
                .select('*')
                .order('category', { ascending: true });

            if (fetchError) {
                console.error('Supabase error fetching services:', fetchError);
                throw fetchError;
            }

            setServices(data || []);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to fetch services';
            setError(errorMessage);
            console.error('Error fetching services details:', {
                message: errorMessage,
                error: err
            });
        } finally {
            setLoading(false);
        }
    }

    const addService = async (service: Omit<Service, 'id' | 'created_at' | 'updated_at'>) => {
        try {
            const { data, error } = await supabase
                .from('services')
                .insert([service])
                .select()
                .single();
            if (error) throw error;
            setServices(prev => [...prev, data]);
            return data;
        } catch (err) {
            console.error('Error adding service:', err);
            throw err;
        }
    };

    const updateService = async (id: string, updates: Partial<Service>) => {
        try {
            const { data, error } = await supabase
                .from('services')
                .update({ ...updates, updated_at: new Date().toISOString() })
                .eq('id', id)
                .select()
                .single();
            if (error) throw error;
            setServices(prev => prev.map(s => s.id === id ? data : s));
            return data;
        } catch (err) {
            console.error('Error updating service:', err);
            throw err;
        }
    };

    const deleteService = async (id: string) => {
        try {
            const { error } = await supabase
                .from('services')
                .delete()
                .eq('id', id);
            if (error) throw error;
            setServices(prev => prev.filter(s => s.id !== id));
        } catch (err) {
            console.error('Error deleting service:', err);
            throw err;
        }
    };

    return {
        services,
        loading,
        error,
        refetch: fetchServices,
        addService,
        updateService,
        deleteService,
        getServicesByCategory: (category: string) => services.filter(s => s.category === category),
        getServiceById: (id: string) => services.find(s => s.id === id)
    };
}
