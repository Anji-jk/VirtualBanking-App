
// import { useState, useEffect, useMemo } from "react";
// import { approveRegistration, rejectRegistration } from "@/api/manager.api";
// import { useCustomers } from "./useCustomers";
// import Toast from "@/components/common/Toast";
// import { isWithinRegistrationDate } from "@/utils/dateFilters";

// const DEFAULT_FILTERS = { search: "", accountType: "All", dateFilter: "All", startDate: null, endDate: null };



// export const useRegistrationQueue = () => {
//     // Fetch Pending records only from API
//     const { customers, isLoading, error, refetch } = useCustomers("Pending");

//     const [filters, setFilters] = useState(DEFAULT_FILTERS);
//     const [page, setPage] = useState(1);
//     const [perPage, setPerPage] = useState(10);
//     const [actionLoading, setActionLoading] = useState(false);

//     // Client-side filtering on fetched records
//     const filteredRows = useMemo(() => {
//         return customers.filter((row) => {
//             const search = filters.search.trim().toLowerCase();

//             if (search) {
//                 const matches =
//                     row.customerName.toLowerCase().includes(search) ||
//                     row.customerEmail.toLowerCase().includes(search) ||
//                     row.customerCode.toLowerCase().includes(search) ||
//                     row.customerPhone.includes(search);

//                 if (!matches) return false;
//             }

//             if (
//                 filters.accountType &&
//                 filters.accountType !== "All" &&
//                 !row.requestType.toLowerCase().startsWith(filters.accountType.toLowerCase())
//             ) {
//                 return false;
//             }

//             return isWithinRegistrationDate(
//                 row.submittedOnRaw,
//                 filters.dateFilter,
//                 filters.startDate,
//                 filters.endDate
//             );
//         });
//     }, [customers, filters]);

//     // Reset pagination to page 1 on filter change
//     useEffect(() => {
//         setPage(1);
//     }, [filters]);

//     // Client-side pagination
//     const paginatedRows = useMemo(() => {
//         const start = (page - 1) * perPage;
//         return filteredRows.slice(start, start + perPage);
//     }, [filteredRows, page, perPage]);

//     const handleApprove = async (row) => {
//         try {
//             setActionLoading(true);
//             await approveRegistration(row.id);
//             Toast.success(`Registration for ${row.customerName} approved successfully`);
//             await refetch();
//         } catch (err) {
//             Toast.error("Failed to approve customer");
//         } finally {
//             setActionLoading(false);
//         }
//     };

//     const handleReject = async (row) => {
//         try {
//             setActionLoading(true);
//             await rejectRegistration(row.id);
//             Toast.success(`Registration for ${row.customerName} rejected successfully`);
//             await refetch();
//         } catch (err) {
//             Toast.error("Failed to reject customer");
//         } finally {
//             setActionLoading(false);
//         }
//     };

//     const handleReset = () => {
//         setFilters(DEFAULT_FILTERS);
//     };

//     return {
//         filters,
//         setFilters,
//         page,
//         setPage,
//         perPage,
//         setPerPage,
//         rows: paginatedRows,
//         totalEntries: filteredRows.length,
//         isLoading,
//         actionLoading,
//         error,
//         handleApprove,
//         handleReject,
//         handleReset,
//         refetch,
//     };
// };

import { useState, useEffect } from "react";
import { approveRegistration, rejectRegistration } from "@/api/manager.api";
import { useCustomers } from "./useCustomers";
import Toast from "@/components/common/Toast";
import { getDateRangeParams } from "@/utils/transactionDateFilters";

const DEFAULT_FILTERS = { search: "", accountType: "All", dateFilter: "All", startDate: null, endDate: null };

export const useRegistrationQueue = () => {
    const [filters, setFilters] = useState(DEFAULT_FILTERS);
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearch(filters.search), 300);
        return () => clearTimeout(handler);
    }, [filters.search]);

    useEffect(() => {
        setPage(1);
    }, [filters.accountType, filters.dateFilter, filters.startDate, filters.endDate, debouncedSearch]);

    const { startDate, endDate } = getDateRangeParams(
        filters.dateFilter,
        filters.startDate,
        filters.endDate
    );

    const {
        customers: rows,
        totalEntries,
        isLoading,
        error,
        refetch,
    } = useCustomers({
        page,
        limit: perPage,
        search: debouncedSearch.trim() || undefined,
        status: "Pending",
        accountType: filters.accountType !== "All" ? filters.accountType.toLowerCase() : undefined,
        startDate,
        endDate,
    });

    const handleApprove = async (row) => {
        try {
            setActionLoading(true);
            await approveRegistration(row.id);
            Toast.success(`Registration for ${row.customerName} approved successfully`);
            await refetch();
        } catch (err) {
            Toast.error("Failed to approve customer");
        } finally {
            setActionLoading(false);
        }
    };

    const handleReject = async (row) => {
        try {
            setActionLoading(true);
            await rejectRegistration(row.id);
            Toast.success(`Registration for ${row.customerName} rejected successfully`);
            await refetch();
        } catch (err) {
            Toast.error("Failed to reject customer");
        } finally {
            setActionLoading(false);
        }
    };

    const handleReset = () => {
        setFilters(DEFAULT_FILTERS);
        setPage(1);
    };

    return {
        filters,
        setFilters,
        page,
        setPage,
        perPage,
        setPerPage,
        rows,
        totalEntries,
        isLoading,
        actionLoading,
        error,
        handleApprove,
        handleReject,
        handleReset,
        refetch,
    };
};