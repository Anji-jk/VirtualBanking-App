import { useState, useEffect, useCallback } from "react";
import { getCustomers } from "@/api/manager.api";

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

export const useCustomers = (status) => {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
  
    // Convert array to string (e.g. "Active,Inactive") to stabilize the dependency
    const statusKey = Array.isArray(status) ? status.join(",") : status;
  
    const fetchData = useCallback(async () => {
      try {
        setIsLoading(true);
        setError("");
  
        const res = await getCustomers(status);
        // const rawList = res?.data?.items || res?.data || res || [];
  
        setData(Array.isArray(res.data)?res.data.map(mapCustomerToQueue): []);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.error || "Failed to load customer records.");
      } finally {
        setIsLoading(false);
      }
    }, [statusKey]); // Depend on stable string key instead of status array reference
  
    useEffect(() => {
      fetchData();
    }, [fetchData]);
  
    return { customers: data, isLoading, error, refetch: fetchData };
  };