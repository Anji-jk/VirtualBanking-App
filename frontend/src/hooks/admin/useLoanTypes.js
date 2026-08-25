import { useState, useEffect, useCallback } from 'react';
import { getLoanTypes } from '@/api/loan.api';
import Toast from '@/components/common/Toast';

export const useLoanTypes = () => {
    const [loanTypes, setLoanTypes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchLoanTypes = useCallback(async () => {
        setIsLoading(true);
        setError('');
        try {
            const res = await getLoanTypes();
            setLoanTypes(res.data || []);
        } catch (err) {
            console.error('API Error (Loan Types):', err);
            const msg = err.response?.data?.message || 'Failed to load loan types.';
            setError(msg);
            Toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchLoanTypes();
    }, [fetchLoanTypes]);

    return { loanTypes, isLoading, error, refetch: fetchLoanTypes };
};