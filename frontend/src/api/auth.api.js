import axiosClient from "./axiosClient";

export const register = (data) => {
    return axiosClient.post("/auth/register",data);
}

export const loginCustomer = (data) => {
    return axiosClient.post("/auth/customer/login",data);
}

// Add to auth.api.js:

export async function getCurrentUser() {
    const response = await axiosClient.get('/auth/me');
    return response.data;
}

export async function refreshAccessToken() {
    const response = await axiosClient.post('/auth/refresh');
    return response.data;
}