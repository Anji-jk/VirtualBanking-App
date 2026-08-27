// import { useState, useEffect, useMemo } from "react";
// import { useCustomers } from "./useCustomers";
// import { useNavigate } from "react-router-dom";
// import { freezeCustomer, activateCustomer } from "@/api/manager.api";
// import Toast from "@/components/common/Toast";
// import { isWithinRegistrationDate } from "@/utils/dateFilters";

// const DEFAULT_MANAGEMENT_FILTERS = { search: "", status: "All", dateFilter: "All", startDate: null, endDate: null };

// export const useCustomerManagement = () => {

//     const navigate = useNavigate();
//     const [filters, setFilters] = useState(DEFAULT_MANAGEMENT_FILTERS);
//     const [page, setPage] = useState(1);
//     const [perPage, setPerPage] = useState(10);

//     // Fetch active and inactive customer populations upfront
//     const {
//         customers,
//         isLoading,
//         error,
//         refetch,
//     } = useCustomers(["Active", "Suspended"]);

//     // Client-side filtering on fetched dataset
//     const filteredCustomers = useMemo(() => {
//         return customers.filter((customer) => {
//             const search = filters.search.trim().toLowerCase();

//             if (search) {
//                 console.log(search);
//                 const matches =
//                     customer.customerName?.toLowerCase().includes(search) ||
//                     customer.customerEmail?.toLowerCase().includes(search) ||
//                     customer.customerCode?.toLowerCase().includes(search)

//                 if (!matches) return false;
//             }

//             if (
//                 filters.status &&
//                 filters.status !== "All" &&
//                 customer.status?.toLowerCase() !== filters.status.toLowerCase()
//             ) {
//                 return false;
//             }

//             return isWithinRegistrationDate(
//                 customer.submittedOnRaw,
//                 filters.dateFilter,
//                 filters.startDate,
//                 filters.endDate
//             );
//         });
//     }, [customers, filters]);

//     useEffect(() => {
//         setPage(1);
//     }, [filters]);

//     // Client-side pagination
//     const paginatedCustomers = useMemo(() => {
//         const start = (page - 1) * perPage;
//         return filteredCustomers.slice(start, start + perPage);
//     }, [filteredCustomers, page, perPage]);

//     const handleViewCustomer = (id) => {
//         console.log("id clicked", id)
//         navigate(`${id}`)

//     }

//     const handleFreezeCustomer = async(id) => {
//         try{
//             const res = await freezeCustomer(id);
//             Toast.success("Customer is deactivated")
//             await refetch();

//         }
//         catch(err){
//             Toast.error(err?.message)
//         }

//     }

//     const handleUnfreezeCustomer = async(id) => {
//         try{
//             const res = await activateCustomer(id);
//             Toast.success("Customer is activated")
//             await refetch();

//         }
//         catch(err){
//             Toast.error(err?.message)
//         }

//     }

//     const handleReset = () => {
//         setFilters(DEFAULT_MANAGEMENT_FILTERS);
//     };

//     return {
//         filters,
//         setFilters,
//         page,
//         setPage,
//         perPage,
//         setPerPage,
//         customers: paginatedCustomers,
//         totalEntries: filteredCustomers.length,
//         isLoading,
//         error,
//         handleViewCustomer,
//         handleFreezeCustomer,
//         handleUnfreezeCustomer,
//         handleReset,
//         refetch,
//     };
// };

import { useState, useEffect } from "react";
import { useCustomers } from "./useCustomers";
import { useNavigate } from "react-router-dom";
import { freezeCustomer, activateCustomer } from "@/api/manager.api";
import Toast from "@/components/common/Toast";
import { getDateRangeParams } from "@/utils/transactionDateFilters";

const DEFAULT_MANAGEMENT_FILTERS = { search: "", status: "All", dateFilter: "All", startDate: null, endDate: null };

export const useCustomerManagement = () => {
    const navigate = useNavigate();

    const [filters, setFilters] = useState(DEFAULT_MANAGEMENT_FILTERS);
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);

    // debounce the search box only
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearch(filters.search), 300);
        return () => clearTimeout(handler);
    }, [filters.search]);

    // any filter change resets back to page 1
    useEffect(() => {
        setPage(1);
    }, [filters.status, filters.dateFilter, filters.startDate, filters.endDate, debouncedSearch]);

    const { startDate, endDate } = getDateRangeParams(
        filters.dateFilter,
        filters.startDate,
        filters.endDate
    );

    // This screen only ever shows Active/Suspended customers (Pending lives
    // in the registration queue). "All" here means both, not every status.
    const status = filters.status !== "All" ? filters.status : ["Active", "Suspended"];

    const { customers, totalEntries,stats, isLoading, error, refetch } = useCustomers({
        page,
        limit: perPage,
        search: debouncedSearch.trim() || undefined,
        status,
        startDate,
        endDate,
    });

    const handleViewCustomer = (id) => {
        navigate(`${id}`);
    };

    const handleFreezeCustomer = async (id) => {
        try {
            await freezeCustomer(id);
            Toast.success("Customer is deactivated");
            await refetch();
        } catch (err) {
            Toast.error(err?.message);
        }
    };

    const handleUnfreezeCustomer = async (id) => {
        try {
            await activateCustomer(id);
            Toast.success("Customer is activated");
            await refetch();
        } catch (err) {
            Toast.error(err?.message);
        }
    };

    const handleReset = () => {
        setFilters(DEFAULT_MANAGEMENT_FILTERS);
        setPage(1);
    };

    return {
        filters,
        setFilters,
        page,
        setPage,
        perPage,
        setPerPage,
        customers,
        totalEntries,
        stats,
        isLoading,
        error,
        handleViewCustomer,
        handleFreezeCustomer,
        handleUnfreezeCustomer,
        handleReset,
        refetch,
    };
};