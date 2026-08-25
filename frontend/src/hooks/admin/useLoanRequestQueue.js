import { useState, useEffect, useCallback } from 'react';
import { getAllLoanRequests } from '@/api/loan.api';
import { useApproveLoan } from './useApproveLoan';
import Toast from '@/components/common/Toast';
import { getDateRangeParams } from '../../utils/transactionDateFilters';

const DEFAULT_FILTERS = {
    search: '',
    status: 'pending',
    dateFilter: 'all',
    customStart: '',
    customEnd: '',
};

export const useLoanRequestQueue = () => {
    const [requests, setRequests] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    // Pagination state
    const [page, setPage] = useState(0);
    const [perPage, setPerPage] = useState(10);
    const [totalEntries, setTotalEntries] = useState(0);

    // Filters state
    const [filters, setFilters] = useState(DEFAULT_FILTERS);

    // Integrate useApproveLoan hook
    const { approve, reject, isLoading: actionLoading } = useApproveLoan();

    const fetchRequests = useCallback(async () => {
        setIsLoading(true);
        setError('');
        try {
            // Compute ISO dates using your date range utility
            const { startDate, endDate } = getDateRangeParams(
                filters.dateFilter,
                filters.customStart,
                filters.customEnd
            );

            const queryParams = {
                page: page + 1,
                limit: perPage,
                search: filters.search || undefined,
                status: filters.status !== 'all' ? filters.status : undefined,
                startDate,
                endDate,
            };

            const res = await getAllLoanRequests(queryParams);
            const responseData = res.data;

            if (Array.isArray(responseData)) {
                setRequests(responseData);
                setTotalEntries(responseData.length);
            } else {
                setRequests(responseData?.items || responseData?.requests || []);
                setTotalEntries(responseData?.total || 0);
            }
        } catch (err) {
            console.error('API Error (Loan Requests Queue):', err);
            const msg = err.response?.data?.message || 'Failed to load loan requests queue.';
            setError(msg);
            Toast.error(msg);
        } finally {
            setIsLoading(false);
        }
    }, [page, perPage, filters]);

    useEffect(() => {
        fetchRequests();
    }, [fetchRequests]);

    const handleReset = () => {
        setFilters(DEFAULT_FILTERS);
        setPage(0);
    };

    // Delegate approve action to useApproveLoan
    const handleApprove = async (requestId) => {
        try {
            await approve(requestId);
            await fetchRequests(); // Refresh table state upon success
        } catch (err) {
            // Toast & error handling managed inside useApproveLoan
        }
    };

    // Delegate reject action to useApproveLoan
    const handleReject = async (requestId, rejectionReason) => {
        try {
            await reject(requestId, rejectionReason);
            await fetchRequests(); // Refresh table state upon success
        } catch (err) {
            // Toast & error handling managed inside useApproveLoan
        }
    };

    return {
        rows: requests,
        isLoading,
        actionLoading,
        loadError: error,
        totalEntries,
        page,
        perPage,
        filters,
        setPage,
        setPerPage,
        setFilters,
        handleReset,
        handleApprove,
        handleReject,
        refetch: fetchRequests,
    };
};