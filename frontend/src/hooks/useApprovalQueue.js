import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { getCustomers, approveRegistration, rejectRegistration } from '../api/manager.api';

import Toast from '@/components/common/Toast';

const DEFAULT_FILTERS = { search: '', accountType: 'All', dateFilter: 'All' }

const mapCustomerToQueue = (customer) => {

    return {
        id: customer.customerId,
        customerCode: customer.customerCode,
        customerName: `${customer.firstName} ${customer.lastName}`,
        customerEmail: customer.email,
        customerPhone: customer.phoneNumber,
        avatarUrl: null,
        requestType: `${customer.intendedAccountType} Account`,
        submittedOnRaw: new Date(customer.createdAt),
        submittedOn: new Date(customer.createdAt).toLocaleString('en-IN', {
            day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
        }),
        status: customer.status,
    }
}

const isWithinDateFilter = (date, dateFilter) => {
    if (dateFilter == 'All') return true;

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (dateFilter == 'Today') return date >= startOfToday;

    if (dateFilter == 'ThisWeek') {
        const startOfWeek = new Date(startOfToday);
        startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
        return date >= startOfWeek;
    }

    if (dateFilter == 'ThisMonth') {
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        return date >= startOfMonth;
    }
    return true;
}


export const useApprovalQueue = () => {
    const [registrationRows, setRegistrationRows] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState('');


    const fetchRegistrationQueue = useCallback(async () => {
        try {
            setIsLoading(true);
            setLoadError('');
            const res = await getCustomers("Pending");
            setRegistrationRows(res.data.map(mapCustomerToQueue));

        }
        catch (err) {
            console.log(err);
            setLoadError(err.response?.data?.error || 'Failed to load registration queue.');
        }
        finally {
            setIsLoading(false);
        }
    }, [])

    useEffect(() => {
        fetchRegistrationQueue();
    }, [fetchRegistrationQueue]);

    const tabs = [
        {
            key: 'registration',
            label: 'Registartion',
            count: registrationRows.length,
            rows: registrationRows
        },
        {
            key: 'loans',
            label: 'Loans',
            count: registrationRows.length,
            rows: registrationRows

        },
        {
            key: 'closures',
            label: 'CLosures',
            count: registrationRows.length,
            rows: registrationRows
        }
    ]


    return {
        tabs,
        isLoading,
        loadError,
        refetch: fetchRegistrationQueue,
    }
};


export const useRegistrationQueue = () => {
    const [allRows, setAllRows] = useState([]); // everything fetched, unfiltered
    const [filters, setFilters] = useState(DEFAULT_FILTERS);
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(5);

    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState('');

    const fetchRegistrationQueue = useCallback(async () => {
        try {
            setIsLoading(true);
            setLoadError('');
            const res = await getCustomers("Pending");
            setAllRows(res.data.map(mapCustomerToQueue));

        }
        catch (err) {
            console.log(err);
            setLoadError(err.response?.data?.error || 'Failed to load registration queue.');
        }
        finally {
            setIsLoading(false);
        }
    }, [])

    useEffect(() => {
        fetchRegistrationQueue();
    }, [fetchRegistrationQueue]);

    const filteredRows = useMemo(() => {
        return allRows.filter((row) => {
            if (filters.search.trim()) {
                const term = filters.search.trim().toLowerCase();

                const matches = row.customerName.toLowerCase().includes(term) ||
                    row.customerEmail.toLowerCase().includes(term) ||
                    row.customerCode.includes(term) ||
                    row.customerPhone.includes(term)

                if (!matches) return false;
            }

            if (filters.accountType !== 'All' && row.requestType.split(" ")[0] !== filters.accountType.toLowerCase()) return false;

            if (!isWithinDateFilter(row.submittedOnRaw, filters.dateFilter)) return false;

            return true;
        })
    }, [allRows, filters]);

    // Reset to page 1 whenever filters change — avoids landing on an
    // empty page after narrowing results down.
    useEffect(() => {
        setPage(1);
    }, [filters]);

    const paginatedRows = useMemo(() => {
        const start = (page - 1) * perPage;
        return filteredRows.slice(start, start + perPage);
    }, [filteredRows, page, perPage]);

    const handleApprove = async(row) => {
        console.log("approved");
        try{

            await approveRegistration(row.id);
            Toast.success(`Registration for ${row.customerName} approved successfully`);
            fetchRegistrationQueue();

        }
        catch(err){
            Toast.error("Failed to approve customer");
        }

    }

    const handleReject = async(row) =>{
        console.log("approved");
        try{
            await rejectRegistration(row.id);
            Toast.success(`Registration for ${row.customerName} rejected successfully`);
            fetchRegistrationQueue();

        }
        catch(err){
            Toast.error("Failed to reject customer");
        }

    }

    const handleReset = () => {
        console.log("reset clicked")
        setFilters(DEFAULT_FILTERS);
    }


    return {
        filters,
        setFilters,
        page,
        setPage,
        perPage,
        setPerPage,
        rows: paginatedRows,
        totalEntries: filteredRows.length,
        isLoading,
        loadError,
        handleApprove,
        handleReject,
        handleReset,
        
    };
}
