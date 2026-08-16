import axiosClient from "./axiosClient";

export const register = (data) => {
    return axiosClient.post("/auth/register",data);
}

export const loginCustomer = (data) => {
    return axiosClient.post("/auth/customer/login",data);
}