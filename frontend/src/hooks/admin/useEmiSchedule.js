import { useState, useEffect, useCallback } from 'react';
import { getEmiSchedule, payEmi } from '@/api/loan.api';
import Toast from '@/components/common/Toast';

export const useEmiSchedule = (accountNumber) => {
    const [emis, setEmis] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    // Backend route: GET /loan/accounts/:accountNumber/schedule
    const fetchEmis = useCallback(async () => {
        if (!accountNumber) return;
        setIsLoading(true);
        setError('');
        try {
            const res = await getEmiSchedule(accountNumber);
            setEmis(res.data || []);
        } catch (err) {
            console.error('API Error (EMI Schedule):', err);
            const msg = err.response?.data?.message || 'Failed to load EMI schedule.';
            setError(msg);
            Toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    }, [accountNumber]);

    // Backend route: POST /loan/schedule/:scheduleId/pay
    const payEmiInstallment = useCallback(async (scheduleId, options = {}) => {
        try {
            const res = await payEmi(scheduleId);
            Toast.success('EMI paid successfully');
            if (options.onSuccess) options.onSuccess(res.data);
            await fetchEmis();
            return res.data;
        } catch (err) {
            console.error('API Error (Pay EMI):', err);
            const msg = err.response?.data?.message || 'Failed to process EMI payment.';
            Toast.error(msg);
            if (options.onError) options.onError(msg);
        }
    }, [fetchEmis]);

    useEffect(() => {
        fetchEmis();
    }, [fetchEmis]);

    return { emis, isLoading, error, refetch: fetchEmis, payEmiInstallment };
};