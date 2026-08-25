import { useState, useCallback } from 'react';
import { approveLoanRequest, rejectLoanRequest } from '@/api/loan.api';
import Toast from '@/components/common/Toast';

export const useApproveLoan = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const approve = useCallback(async (loanAccountId, requestId, options = {}) => {
        setIsLoading(true);
        setError('');
        try {
            const res = await approveLoanRequest(loanAccountId, requestId);
            Toast.success('Loan approved and disbursed successfully');
            if (options.onSuccess) options.onSuccess(res.data);
            return res.data;
        } catch (err) {
            console.error('API Error (Approve Loan):', err);
            const msg = err.response?.data?.message || 'Failed to approve loan.';
            setError(msg);
            Toast.error(msg);
            if (options.onError) options.onError(msg);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const reject = useCallback(async (loanAccountId, requestId, rejectionReason, options = {}) => {
        setIsLoading(true);
        setError('');
        try {
            const res = await rejectLoanRequest(loanAccountId, requestId, { rejectionReason });
            Toast.success('Loan request rejected');
            if (options.onSuccess) options.onSuccess(res.data);
            return res.data;
        } catch (err) {
            console.error('API Error (Reject Loan):', err);
            const msg = err.response?.data?.message || 'Failed to reject loan.';
            setError(msg);
            Toast.error(msg);
            if (options.onError) options.onError(msg);
        } finally {
            setIsLoading(false);
        }
    }, []);

    return { approve, reject, isLoading, error };
};