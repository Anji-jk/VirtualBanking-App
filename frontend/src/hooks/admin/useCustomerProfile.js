import { useState, useEffect, useCallback } from 'react';
import { getCustomerById, updateCustomerById } from '@/api/manager.api';

export const useCustomerProfile = (customerId) => {
    const [customer, setCustomer] = useState(null);
    const [accounts, setAccounts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);
    const [loadError, setLoadError] = useState('');

    // Edit state managed directly in the hook
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({});

    const fetchProfile = useCallback(async () => {
        if (!customerId) {
            console.warn("Aborted: customerId is falsy");
            return;
        }

        try {
            setIsLoading(true);
            setLoadError('');
            const res = await getCustomerById(customerId);

            setCustomer(res.data.customer);
            setAccounts(res.data.accounts);
        } catch (err) {
            console.error("API Error:", err);
            setLoadError(
                err.response?.data?.message || err.response?.data?.error || 'Failed to load customer profile.'
            );
        } finally {
            setIsLoading(false);
        }
    }, [customerId]);

    const startEditing = () => setIsEditing(true);
    
    const cancelEditing = () => {
        setIsEditing(false);
        // Reset local draft state back to original customer object
        if (customer) {
            setFormData({
                email: customer.email || "",
                phoneNumber: customer.phoneNumber || "",
                occupation: customer.occupation || "",
                gender: customer.gender || "",
                maritalStatus: customer.maritalStatus || "",
            });
        }
    };

    const handleFormChange = (updatedFields) => {
        setFormData((prev) => ({ ...prev, ...updatedFields }));
    };

    const saveProfile = async () => {
        if (!customerId) return;
        try {
            setIsUpdating(true);
            console.log("edit form",formData);
            const res = await updateCustomerById(customerId, formData);
            
            if (res?.data?.customer) {
                setCustomer(res.data.customer);
            } else {
                await fetchProfile();
            }
            setIsEditing(false);
            return res;
        } catch (err) {
            console.error("Update Error:", err);
            throw err;
        } finally {
            setIsUpdating(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile]);

    return { 
        customer, 
        accounts, 
        isLoading, 
        isUpdating, 
        loadError, 
        refetch: fetchProfile,
        isEditing,
        formData,
        startEditing,
        cancelEditing,
        handleFormChange,
        saveProfile,
    };
};