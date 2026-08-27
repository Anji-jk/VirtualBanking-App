// import React, { useState, useEffect, useCallback, useMemo } from 'react'
// import { getCustomers, approveRegistration, rejectRegistration } from '@/api/manager.api';
// import { useCustomers } from './useCustomers';
// import { useNavigate } from 'react-router-dom';
// import Toast from '@/components/common/Toast';



// export const useApprovalQueue = () => {
//     const navigate = useNavigate();
//     const { customers, isLoading, error, refetch } = useCustomers("Pending");

//     const tabs = useMemo(
//         () => [
//             {
//                 key: "registration",
//                 label: "Registration",
//                 count: customers.length,
//                 rows: customers,
//             },
//             {
//                 key: "loans",
//                 label: "Loans",
//                 count: 0,
//                 rows: [],
//             },
//             {
//                 key: "closures",
//                 label: "Closures",
//                 count: 0,
//                 rows: [],
//             },
//         ],
//         [customers]
//     );

//     const handleApprove = async (row, tabKey) => {
//         if (tabKey === "registration") {
//             try {
//                 await approveRegistration(row.id);
//                 Toast.success(`Registration for ${row.customerName} approved successfully`);
//                 await refetch();
//             } catch (err) {
//                 Toast.error("Failed to approve customer");
//             }
//         }
//     };

//     const handleReject = async (row, tabKey) => {
//         if (tabKey === "registration") {
//             try {
//                 await rejectRegistration(row.id);
//                 Toast.success(`Registration for ${row.customerName} rejected successfully`);
//                 await refetch();
//             } catch (err) {
//                 Toast.error("Failed to reject customer");
//             }
//         }
//     };

//     const handleViewAll = (tabKey) => {
//         switch (tabKey) {
//             case "registration":
//                 navigate("/manager/registration-queue");
//                 break;
//             default:
//                 navigate("/manager");
//         }
//     };

//     return {
//         tabs,
//         isLoading,
//         error,
//         handleApprove,
//         handleReject,
//         handleViewAll,
//         refetch,
//     }
// };

import { useMemo } from 'react';
import { approveRegistration, rejectRegistration } from '@/api/manager.api';
import { useCustomers } from './useCustomers';
import { useNavigate } from 'react-router-dom';
import Toast from '@/components/common/Toast';

export const useApprovalQueue = () => {
    const navigate = useNavigate();

    // This is a dashboard preview widget, not a full listing — it only
    // needs a handful of rows to show plus the TRUE pending count for the
    // badge. totalEntries gives the real count now that useCustomers
    // paginates server-side; customers.length would only ever be <= limit.
    const {
        customers,
        totalEntries,
        isLoading,
        error,
        refetch,
    } = useCustomers({
        status: "Pending",
        page: 1,
        limit: 5,
    });

    const tabs = useMemo(
        () => [
            {
                key: "registration",
                label: "Registration",
                count: totalEntries,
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
        [customers, totalEntries]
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
    };
};