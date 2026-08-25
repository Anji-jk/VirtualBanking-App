import { useState, useCallback } from 'react';
import { createLoanRequest } from '@/api/loan.api';
import Toast from '@/components/common/Toast';

export const useCreateLoanRequest = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    // Backend service: submitLoanRequest(customerId, { loanTypeId, requestedAmount, tenureMonths })
    const submitRequest = useCallback(async (customerId, payload, options = {}) => {
        setIsLoading(true);
        setError('');
        try {
            const res = await createLoanRequest(customerId, payload);
            Toast.success('Loan request created successfully');
            if (options.onSuccess) options.onSuccess(res.data);
            return res.data;
        } catch (err) {
            console.error('API Error (Create Loan Request):', err);
            const msg = err.response?.data?.message || 'Failed to create loan request.';
            setError(msg);
            Toast.error(msg);
            if (options.onError) options.onError(msg);
        } finally {
            setIsLoading(false);
        }
    }, []);

    return { submitRequest, isLoading, error };
};