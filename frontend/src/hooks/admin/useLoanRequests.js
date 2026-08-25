import { useState, useEffect, useCallback } from 'react';
import { getLoanRequests } from '@/api/loan.api';
import Toast from '@/components/common/Toast';

export const useLoanRequests = (loanAccountId) => {
    const [requests, setRequests] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchRequests = useCallback(async () => {
        if (!loanAccountId) return;
        setIsLoading(true);
        setError('');
        try {
            const res = await getLoanRequests(loanAccountId);
            setRequests(res.data || []);
        } catch (err) {
            console.error('API Error (Loan Requests):', err);
            const msg = err.response?.data?.message || 'Failed to load loan requests.';
            setError(msg);
            Toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    }, [loanAccountId]);

    useEffect(() => {
        fetchRequests();
    }, [fetchRequests]);

    return { requests, isLoading, error, refetch: fetchRequests };
};