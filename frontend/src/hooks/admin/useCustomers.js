// import { useState, useEffect, useCallback } from "react";
// import { getCustomers } from "@/api/manager.api";

// const mapCustomerToQueue = (customer) => {
//     return {
//         id: customer.customerId,
//         customerCode: customer.customerCode,
//         customerName: `${customer.firstName} ${customer.lastName}`,
//         customerEmail: customer.email,
//         customerPhone: customer.phoneNumber,
//         avatarUrl: null,
//         requestType: `${customer.intendedAccountType} Account`,
//         submittedOnRaw: new Date(customer.createdAt),
//         submittedOn: new Date(customer.createdAt).toLocaleString('en-IN', {
//             day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
//         }),
//         status: customer.status,
//     }
// }

// export const useCustomers = (status) => {
//     const [data, setData] = useState([]);
//     const [isLoading, setIsLoading] = useState(true);
//     const [error, setError] = useState("");

//     // Convert array to string (e.g. "Active,Inactive") to stabilize the dependency
//     const statusKey = Array.isArray(status) ? status.join(",") : status;

//     const fetchData = useCallback(async () => {
//       try {
//         setIsLoading(true);
//         setError("");

//         const res = await getCustomers(status);
//         // const rawList = res?.data?.items || res?.data || res || [];

//         setData(Array.isArray(res.data)?res.data.map(mapCustomerToQueue): []);
//       } catch (err) {
//         console.error(err);
//         setError(err.response?.data?.error || "Failed to load customer records.");
//       } finally {
//         setIsLoading(false);
//       }
//     }, [statusKey]); // Depend on stable string key instead of status array reference

//     useEffect(() => {
//       fetchData();
//     }, [fetchData]);

//     return { customers: data, isLoading, error, refetch: fetchData };
//   };

import { useState, useCallback, useEffect } from "react";
import { getCustomers } from "@/api/manager.api";

const mapCustomerToQueue = (customer) => ({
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
});

/**
 * params: { page, limit, search, status, startDate, endDate, accountType }
 * Server does the filtering/pagination now — this hook just fetches
 * whatever params it's given and reports back the page + total count.
 */
export const useCustomers = (params = {}) => {
  const [customers, setCustomers] = useState([]);
  const [totalEntries, setTotalEntries] = useState(0);
  const [stats, setStats] = useState([])
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // params is a fresh object every render from the caller — serialize it
  // to a stable string so the effect doesn't refetch on every re-render.
  const paramsKey = JSON.stringify(params);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");

      const res = await getCustomers(params);
      setCustomers(
        Array.isArray(res?.data?.customers)
          ? res.data.customers.map(mapCustomerToQueue)
          : []
      );
      setTotalEntries(res?.data?.totalCount || 0);
      setStats(res?.data.stats || []);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Failed to load customer records.");
      setCustomers([]);
      setTotalEntries(0);
      setStats([]);
    } finally {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramsKey]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { customers, totalEntries,stats, isLoading, error, refetch: fetchData };
};