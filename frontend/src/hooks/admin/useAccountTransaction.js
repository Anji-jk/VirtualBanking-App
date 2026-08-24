import { useState, useEffect, useCallback } from "react";
import { getDateRangeParams } from "@/utils/transactionDateFilters";
import Toast from "@/components/common/Toast";
import { fetchAccountTransactionsApi, sendMoneyTransactionApi, addMoneyTransactionApi } from "@/api/transaction.api";

export const useAccountTransactions = (accountNumber) => {

    const [transactions, setTransactions] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Pagination & Filter States
    const [page, setPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState("");
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
    const [dateFilter, setDateFilter] = useState("ThisMonth");
    const [customStartDate, setCustomStartDate] = useState("");
    const [customEndDate, setCustomEndDate] = useState("");

    // Added back from the Type/Status filter work — dropped in this
    // version's snapshot, restored here so nothing already built is lost.
    const [transactionType, setTransactionType] = useState("All"); // 'All' | 'Deposit' | 'Withdrawal'
    const [status, setStatus] = useState("All"); // 'All' | 'Completed' | 'Failed'

    // Modal Control States
    const [isSendMoneyOpen, setIsSendMoneyOpen] = useState(false);
    const [isAddMoneyOpen, setIsAddMoneyOpen] = useState(false);

    // Debounce search input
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

    // Fetch Transactions
    const fetchTransactions = useCallback(async () => {
        if (!accountNumber) return;

        setLoading(true);
        setError(null);

        try {
            const { startDate, endDate } = getDateRangeParams(
                dateFilter,
                customStartDate,
                customEndDate
            );

            const params = {
                accountNumber,
                page,
                limit: rowsPerPage, // matches backend's `limit` param now, per your naming choice
                search: debouncedSearchTerm.trim() || undefined,
                startDate,
                endDate,
                transactionType: transactionType !== "All" ? transactionType : undefined,
                status: status !== "All" ? status : undefined,
            };

            const response = await fetchAccountTransactionsApi(params);

            console.log("fetching trans", response)
            setTransactions(response?.data.transactions || []);
            setTotalCount(response?.data.total || 0);
        } catch (err) {
            console.error("Error fetching transactions:", err);
            setError(err?.message || "Failed to load transactions");
            setTransactions([]);
            setTotalCount(0);
        } finally {
            setLoading(false);
        }
    }, [
        accountNumber,
        page,
        rowsPerPage,
        debouncedSearchTerm,
        dateFilter,
        customStartDate,
        customEndDate,
        transactionType,
        status,
    ]);


    const handleSendMoney = async (formData, fromAccountNumber) => {
        try {
            setLoading(true);

            const payload = {
                toAccountNumber: formData.accountNumber,
                beneficiaryName: formData.beneficiaryName,
                transferMethod: formData.transferMethod,
                ifscCode: formData.ifscCode || undefined,
                amount: Number(formData.amount),
                remarks: formData.remarks || undefined,
            };

            const res = await sendMoneyTransactionApi(fromAccountNumber, payload);
            Toast.success(`Payment done successfully. Ref: ${res?.data?.referenceNumber}`);
            await fetchTransactions();
            setIsSendMoneyOpen(false);
            return res.data;
        } catch (err) {
            console.error("Error creating send money transaction:", err);
            const errorMessage = err?.response?.data?.error || err?.message || "Transaction failed";
            Toast.error(errorMessage);
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const handleAddMoney = async (formData) => {
        try {
            setLoading(true);
            const payload = {
                accountHolder: formData.accountHolderName,
                amount: Number(formData.amount),
                paymentMethod: formData.paymentMethod,
                remarks: formData.remarks,
            };
            const res = await addMoneyTransactionApi(formData.accountNumber, payload);

            Toast.success(`Money added successfully. Ref: ${res?.data?.referenceNumber}`);
            await fetchTransactions();
            setIsAddMoneyOpen(false);
            return res.data;
        } catch (err) {
            console.error("Error adding money:", err);
            const errorMessage = err?.response?.data?.error || err?.message || "Failed to add money";
            Toast.error(errorMessage);
            setError(errorMessage);
            throw err;
        } finally {
            setLoading(false);
        }
    };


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
        isSendMoneyOpen,
        setIsSendMoneyOpen,
        isAddMoneyOpen,
        setIsAddMoneyOpen,
        handleSendMoney,
        handleAddMoney,
        refetch: fetchTransactions,
    };
};