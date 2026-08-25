import axiosClient from "./axiosClient";

// ─── Loan Account ──────────────────────────────────────────────

export const getLoanAccountDetails = async (accountNumber) => {
    const res = await axiosClient.get(`/loan/accounts/${accountNumber}`);
    return res.data;
};

// ─── Loan Requests ─────────────────────────────────────────────

export const getLoanTypes = async () => {
    const res = await axiosClient.get('/loan/types');
    return res.data;
};

export const getAllLoanRequests = async()=>{
    const res = await axiosClient.get('/loan/all-requests');
    return res.data;
}

export const getLoanRequests = async (accountNumber) => {
    const res = await axiosClient.get(`/loan/accounts/${accountNumber}/requests`);
    return res.data;
};

export const getLoanRequestDetails = async (requestId) => {
    const res = await axiosClient.get(`/loan/requests/${requestId}`);
    return res.data;
};

export const createLoanRequest = async (customerId, payload) => {
    const res = await axiosClient.post(`/loan/requests`, {
        customerId,
        ...payload,
    });
    return res.data;
};

export const approveLoanRequest = async (requestId) => {
    const res = await axiosClient.patch(`/loan/requests/${requestId}/approve`);
    return res.data;
};

export const rejectLoanRequest = async (requestId, payload) => {
    const res = await axiosClient.patch(`/loan/requests/${requestId}/reject`, payload);
    return res.data;
};

// ─── EMI Schedule ──────────────────────────────────────────────

export const getEmiSchedule = async (accountNumber) => {
    const res = await axiosClient.get(`/loan/accounts/${accountNumber}/schedule`);
    return res.data;
};

export const getEmiDetails = async (scheduleId) => {
    const res = await axiosClient.get(`/loan/schedule/${scheduleId}`);
    return res.data;
};

export const payEmi = async (scheduleId) => {
    const res = await axiosClient.post(`/loan/schedule/${scheduleId}/pay`);
    return res.data;
};