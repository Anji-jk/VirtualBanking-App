import { useState, useCallback } from 'react';
import { createAccountApi } from '@/api/manager.api'; 
import Toast from '@/components/common/Toast';

export const useCreateAccount = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const createAccount = useCallback(async (accountData, options = {}) => {
        setIsLoading(true);
        setError('');

        try {
            console.log("creating account for",accountData)

            const res = await createAccountApi(accountData);
            Toast.success("Account created successfully")
            // Trigger optional onSuccess callback
            if (options.onSuccess) {
                options.onSuccess(res.data);
            }
            // return res.data;
        } catch (err) {
            console.error("API Error (Create Account):", err);
            const errorMessage =
            err.response?.data?.message ||
            err.response?.data?.error ||
            'Failed to create account.';
            
            Toast.error(errorMessage)
            setError(errorMessage);

            // Trigger optional onError callback
            if (options.onError) {
                options.onError(errorMessage);
            }
        } finally {
            setIsLoading(false);
        }
    }, []);

    const resetState = useCallback(() => {
        setIsLoading(false);
        setError('');
    }, []);

    return { createAccount, isLoading, error, resetState };
};