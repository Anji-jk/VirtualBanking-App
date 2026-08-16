import axiosClient from "./axiosClient";


export const loginManager = (credentials) => {
    return axiosClient.post('/auth/manager/login',credentials);
}