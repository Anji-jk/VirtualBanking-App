import axiosClient from "./axiosClient";


export const loginManager = async (credentials) => {
    const res = await axiosClient.post('/auth/manager/login', credentials);
    return res.data;
}

export const getCustomers = async (status) => {
    const res = await axiosClient.get('/admin/customers', {
        params: { status },
    });

    return res.data;
}

export const approveRegistration = async (customerId) => {
    const res = await axiosClient.patch(`/admin/customers/${customerId}/approve`);
    return res.data;
}

export const rejectRegistration = async (customerId) => {
    const res = await axiosClient.patch(`/admin/customers/${customerId}/reject`);
    return res.data;
}