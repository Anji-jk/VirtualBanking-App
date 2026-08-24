import axiosClient from "./axiosClient";

export const register = (data) => {
    return axiosClient.post("/auth/register",data);
}

export const loginCustomer = async(credentials) => {
    const res = await axiosClient.post("/auth/customer/login",credentials);
    return res.data;
}


export const loginManager = async (credentials) => {
    const res = await axiosClient.post('/auth/manager/login', credentials);
    return res.data;
}

// Add to auth.api.js:

export async function getCurrentUser() {
    const response = await axiosClient.get('/auth/me');
    return response.data;
}

