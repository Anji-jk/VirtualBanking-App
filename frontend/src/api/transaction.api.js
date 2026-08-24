import axiosClient from "./axiosClient";

export const fetchAccountTransactionsApi = async (params) => {
    const { accountNumber, ...queryParams } = params;
    const res = await axiosClient.get(`transactions/accounts/${accountNumber}`,{
        params:queryParams
    })
    return res.data;
}


export const sendMoneyTransactionApi = async ( accountNumber, transactionData) => {

    const res = await axiosClient.post(`transactions/accounts/${accountNumber}/transfer`,transactionData)
    return res.data;
}

export const addMoneyTransactionApi = async (accountNumber, depositData) => {
    const res = await axiosClient.post(`transactions/accounts/${accountNumber}/deposit`,depositData)
    return res.data;
}