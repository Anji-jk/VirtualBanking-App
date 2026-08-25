import { useState, useEffect, useCallback } from 'react';
import { getLoanAccountDetails } from '@/api/loan.api';
import Toast from '@/components/common/Toast';

export const useLoanAccountDetails = (loanAccountId) => {
    const [loanAccount, setLoanAccount] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchDetails = useCallback(async () => {
        if (!loanAccountId) return;
        setIsLoading(true);
        setError('');
        try {
            const res = await getLoanAccountDetails(loanAccountId);
            setLoanAccount(res.data || null);
        } catch (err) {
            console.error('API Error (Loan Account Details):', err);
            const msg = err.response?.data?.message || 'Failed to load loan account details.';
            setError(msg);
            Toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    }, [loanAccountId]);

    useEffect(() => {
        fetchDetails();
    }, [fetchDetails]);

    return { loanAccount, isLoading, error, refetch: fetchDetails };
};