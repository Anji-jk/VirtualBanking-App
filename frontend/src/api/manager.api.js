import axiosClient from "./axiosClient";


export const getCustomers = async (status) => {
    const res = await axiosClient.get('/admin/customers', {
        params: { status },
    });
    
    return res.data;
}

export const getCustomerById = async(customerId) => {
    
    const response = await axiosClient.get(`/admin/customers/${customerId}`);
    return response.data;
}

export const approveRegistration = async (customerId) => {
    const res = await axiosClient.patch(`/admin/customers/${customerId}/approve`);
    return res.data;
}

export const rejectRegistration = async (customerId) => {
    const res = await axiosClient.patch(`/admin/customers/${customerId}/reject`);
    return res.data;
}

export const createAccountApi = async ( payload) =>{
    const customerId = payload.customerId;
    const res = await axiosClient.post(`/admin/customers/${customerId}/accounts/create`,payload)
    return res.data;
    
}

export const freezeCustomer = async (customerId) => {
    const res = await axiosClient.patch(`/admin/customers/${customerId}/freeze`);
    return res.data;
}


export const activateCustomer = async (customerId) => {
    const res = await axiosClient.patch(`/admin/customers/${customerId}/activate`);
    return res.data;
}

export const updateCustomerById = async (customerId, updateData) => {
    const res = await axiosClient.patch(`/admin/customers/${customerId}/edit`,updateData);
    return res.data;
}

export const fetchCustomerTransactionsApi = async (customerId,params) => {
    const res = await axiosClient.get(`/admin/customers/${customerId}/transactions`,{params});
    return res.data;

}