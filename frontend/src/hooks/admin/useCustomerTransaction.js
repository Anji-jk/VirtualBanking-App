import { useState, useEffect, useCallback } from "react";
import { getDateRangeParams } from "../../utils/transactionDateFilters.js";
import { fetchCustomerTransactionsApi } from "@/api/manager.api";


export const useCustomerTransactions = (customerId, { enabled = true } = {}) => {
    const [transactions, setTransactions] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [page, setPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState("");
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

    // Defaults to ThisMonth, per your requirement.
    const [dateFilter, setDateFilter] = useState("ThisMonth");
    const [customStartDate, setCustomStartDate] = useState("");
    const [customEndDate, setCustomEndDate] = useState("");

    const [transactionType, setTransactionType] = useState("All");
    const [status, setStatus] = useState("All");

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
        }, 300);
        return () => clearTimeout(handler);
    }, [searchTerm]);

    const handleSearchChange = (term) => {
        setSearchTerm(term);
        setPage(1);
    };

    const handleDateFilterChange = (filterType, start = "", end = "") => {
        setDateFilter(filterType);
        if (start) setCustomStartDate(start);
        if (end) setCustomEndDate(end);
        setPage(1);
    };

    const handleTransactionTypeChange = (value) => {
        setTransactionType(value);
        setPage(1);
    };

    const handleStatusChange = (value) => {
        setStatus(value);
        setPage(1);
    };

    const fetchTransactions = useCallback(async () => {
        if (!customerId || !enabled) return;

        setLoading(true);
        setError(null);

        try {
            const { startDate, endDate } = getDateRangeParams(
                dateFilter, customStartDate, customEndDate
            );

            const params = {
                page,
                limit: rowsPerPage,
                search: debouncedSearchTerm.trim() || undefined,
                startDate,
                endDate,
                transactionType: transactionType !== "All" ? transactionType : undefined,
                status: status !== "All" ? status : undefined,
            };

            const response = await fetchCustomerTransactionsApi(customerId, params);

            setTransactions(response?.data.transactions || []);
            setTotalCount(response?.data.totalCount || 0);
        } catch (err) {
            console.error("Error fetching customer transactions:", err);
            setError(err?.message || "Failed to load transactions");
            setTransactions([]);
            setTotalCount(0);
        } finally {
            setLoading(false);
        }
    }, [
        customerId, enabled, page, rowsPerPage, debouncedSearchTerm,
        dateFilter, customStartDate, customEndDate, transactionType, status,
    ]);

    useEffect(() => {
        fetchTransactions();
    }, [fetchTransactions]);

    return {
        transactions,
        totalCount,
        loading,
        error,
        page,
        rowsPerPage,
        searchTerm,
        dateFilter,
        customStartDate,
        customEndDate,
        transactionType,
        status,
        setPage,
        setRowsPerPage,
        setCustomStartDate,
        setCustomEndDate,
        handleSearchChange,
        handleDateFilterChange,
        handleTransactionTypeChange,
        handleStatusChange,
        refetch: fetchTransactions,
    };
};