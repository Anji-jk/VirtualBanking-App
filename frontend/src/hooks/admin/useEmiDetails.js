import { useState, useEffect, useCallback } from 'react';
import { getEmiDetails } from '@/api/loan.api';
import Toast from '@/components/common/Toast';

export const useEmiDetails = (scheduleId) => {
    const [emi, setEmi] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchEmi = useCallback(async () => {
        if (!scheduleId) return;
        setIsLoading(true);
        setError('');
        try {
            const res = await getEmiDetails(scheduleId);
            setEmi(res.data || null);
        } catch (err) {
            console.error('API Error (EMI Details):', err);
            const msg = err.response?.data?.message || 'Failed to load EMI details.';
            setError(msg);
            Toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    }, [scheduleId]);

    useEffect(() => {
        fetchEmi();
    }, [fetchEmi]);

    return { emi, isLoading, error, refetch: fetchEmi };
};