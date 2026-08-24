import { useState, useEffect, useMemo } from "react";
import { useCustomers } from "./useCustomers";
import { useNavigate } from "react-router-dom";
import { freezeCustomer, activateCustomer } from "@/api/manager.api";
import Toast from "@/components/common/Toast";
import { isWithinRegistrationDate } from "@/utils/dateFilters";

const DEFAULT_MANAGEMENT_FILTERS = { search: "", status: "All", dateFilter: "All", startDate: null, endDate: null };

export const useCustomerManagement = () => {

    const navigate = useNavigate();
    const [filters, setFilters] = useState(DEFAULT_MANAGEMENT_FILTERS);
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);

    // Fetch active and inactive customer populations upfront
    const {
        customers,
        isLoading,
        error,
        refetch,
    } = useCustomers(["Active", "Suspended"]);

    // Client-side filtering on fetched dataset
    const filteredCustomers = useMemo(() => {
        return customers.filter((customer) => {
            const search = filters.search.trim().toLowerCase();

            if (search) {
                console.log(search);
                const matches =
                    customer.customerName?.toLowerCase().includes(search) ||
                    customer.customerEmail?.toLowerCase().includes(search) ||
                    customer.customerCode?.toLowerCase().includes(search)

                if (!matches) return false;
            }

            if (
                filters.status &&
                filters.status !== "All" &&
                customer.status?.toLowerCase() !== filters.status.toLowerCase()
            ) {
                return false;
            }

            return isWithinRegistrationDate(
                customer.submittedOnRaw,
                filters.dateFilter,
                filters.startDate,
                filters.endDate
            );
        });
    }, [customers, filters]);

    useEffect(() => {
        setPage(1);
    }, [filters]);

    // Client-side pagination
    const paginatedCustomers = useMemo(() => {
        const start = (page - 1) * perPage;
        return filteredCustomers.slice(start, start + perPage);
    }, [filteredCustomers, page, perPage]);

    const handleViewCustomer = (id) => {
        console.log("id clicked", id)
        navigate(`${id}`)

    }

    const handleFreezeCustomer = async(id) => {
        try{
            const res = await freezeCustomer(id);
            Toast.success("Customer is deactivated")
            await refetch();

        }
        catch(err){
            Toast.error(err?.message)
        }

    }

    const handleUnfreezeCustomer = async(id) => {
        try{
            const res = await activateCustomer(id);
            Toast.success("Customer is activated")
            await refetch();

        }
        catch(err){
            Toast.error(err?.message)
        }

    }

    const handleReset = () => {
        setFilters(DEFAULT_MANAGEMENT_FILTERS);
    };

    return {
        filters,
        setFilters,
        page,
        setPage,
        perPage,
        setPerPage,
        customers: paginatedCustomers,
        totalEntries: filteredCustomers.length,
        isLoading,
        error,
        handleViewCustomer,
        handleFreezeCustomer,
        handleUnfreezeCustomer,
        handleReset,
        refetch,
    };
};