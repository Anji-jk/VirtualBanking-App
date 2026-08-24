import axiosClient from "./axiosClient";

export const getCustomer = async () =>{
    console.log("customer id called");
    const res = await axiosClient.get("/customer/profile");
    return res.data;

}