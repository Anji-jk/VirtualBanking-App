import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { getCustomers, approveRegistration, rejectRegistration } from '@/api/manager.api';
import { useCustomers } from './useCustomers';
import { useNavigate } from 'react-router-dom';
import Toast from '@/components/common/Toast';



export const useApprovalQueue = () => {
    const navigate = useNavigate();
    const { customers, isLoading, error, refetch } = useCustomers("Pending");

    const tabs = useMemo(
        () => [
            {
                key: "registration",
                label: "Registration",
                count: customers.length,
                rows: customers,
            },
            {
                key: "loans",
                label: "Loans",
                count: 0,
                rows: [],
            },
            {
                key: "closures",
                label: "Closures",
                count: 0,
                rows: [],
            },
        ],
        [customers]
    );

    const handleApprove = async (row, tabKey) => {
        if (tabKey === "registration") {
            try {
                await approveRegistration(row.id);
                Toast.success(`Registration for ${row.customerName} approved successfully`);
                await refetch();
            } catch (err) {
                Toast.error("Failed to approve customer");
            }
        }
    };

    const handleReject = async (row, tabKey) => {
        if (tabKey === "registration") {
            try {
                await rejectRegistration(row.id);
                Toast.success(`Registration for ${row.customerName} rejected successfully`);
                await refetch();
            } catch (err) {
                Toast.error("Failed to reject customer");
            }
        }
    };

    const handleViewAll = (tabKey) => {
        switch (tabKey) {
            case "registration":
                navigate("/manager/registration-queue");
                break;
            default:
                navigate("/manager");
        }
    };

    return {
        tabs,
        isLoading,
        error,
        handleApprove,
        handleReject,
        handleViewAll,
        refetch,
    }
};


// export const useRegistrationQueue = () => {
//     const {
//         rows: allRows,
//         isLoading,
//         loadError,
//         refetch
//     } = useRegistrationData();
//     const [filters, setFilters] = useState(DEFAULT_FILTERS);
//     const [page, setPage] = useState(1);
//     const [perPage, setPerPage] = useState(5);
//     const [actionLoading, setActionLoading] = useState(false);


//     const filteredRows = useMemo(() => {
//         return allRows.filter((row) => {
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
//                 row.requestType.split(" ")[0].toLowerCase() !==
//                     filters.accountType.toLowerCase()
//             ) {
//                 return false;
//             }

//             if(
//                 filters.status &&
//                 filters.status !== "All" &&
//                 row.status.toLowerCase() !== filters.status.toLowerCase()
//             ){
//                 return false;
//             }

//             return isWithinDateFilter(
//                 row.submittedOnRaw,
//                 filters.dateFilter
//             );
//         });
//     }, [allRows, filters]);

//     useEffect(() => {
//         setPage(1);
//     }, [filters]);

//     const paginatedRows = useMemo(() => {
//         const start = (page - 1) * perPage;
//         return filteredRows.slice(start, start + perPage);
//     }, [filteredRows, page, perPage]);

//     const handleApprove = async (row) => {
//         console.log("approved");
//         try {
//             setActionLoading(true);
//             await approveRegistration(row.id);
//             Toast.success(`Registration for ${row.customerName} approved successfully`);
//             await refetch();
//             setActionLoading(false);

//         }
//         catch (err) {
//             Toast.error("Failed to approve customer");
//         }
//         finally{
//             setActionLoading(false);
//         }
//     }

//     const handleReject = async (row) => {
//         try {
//             setActionLoading(true);
//             await rejectRegistration(row.id);
//             Toast.success(`Registration for ${row.customerName} rejected successfully`);
//             await refetch();
//             setActionLoading(false);
//         }
//         catch (err) {
//             Toast.error("Failed to reject customer");
//         }
//         finally{
//             setActionLoading(false);
//         }
//     }

//     const handleReset = () => {
//         console.log("reset clicked")
//         setFilters(DEFAULT_FILTERS);
//     }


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
//         loadError,
//         handleApprove,
//         handleReject,
//         handleReset,

//     };
// }

