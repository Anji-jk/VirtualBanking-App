import React, { useState, useCallback, useEffect } from 'react';
import { getCustomer } from '@/api/customer.api';

{/*
    accounts
: 
Array(1)
0
: 
SavingsAccount
: 
{accountNumber: '01232026000156', currentBalance: '0.00', minimumBalance: '0.00', withdrawalLimit: 500000}
accountNumber
: 
"01232026000156"
accountType
: 
"savings"
createdAt
: 
"2026-08-18T09:53:15.000Z"
currency
: 
"INR"
customerId
: 
11
status
: 
"active"
[[Prototype]]
: 
Object
length
: 
1
[[Prototype]]
: 
Array(0)
customer
: 
aadhaarId
: 
"432323234776"
address
: 
"3B, sayantan apartment"
city
: 
"Kolkata"
country
: 
"India"
createdAt
: 
"2026-08-17T05:08:43.000Z"
customerCode
: 
"012320260001"
customerId
: 
11
dateOfBirth
: 
"2001-06-19"
email
: 
"kumbhakar.anji2003@gmail.com"
firstName
: 
"John"
intendedAccountType
: 
"savings"
kycFilePath
: 
null
lastLoginAt
: 
"2026-08-19T05:08:49.000Z"
lastName
: 
"Doe"
mustResetPassword
: 
false
phoneNumber
: 
"9948942323"
postalCode
: 
"700118"
state
: 
"West Bengal"
status
: 
"active"
    */}


function mapAccountToCard(account) {
    const isSavings = account.accountType === 'Savings';
    return {
        accountNumber: account.accountNumber,
        accountType: account.accountType,
        status: account.status,
        balance: isSavings ? account.SavingsAccount?.currentBalance : null,
        // Loan-specific fields (remainingBalance, emiAmount, etc.) will
        // slot in here once a LoanAccount model/association exists —
        // same gap flagged in customer.service.js.
    };
}


export const useCustomerDashboard = () => {
    const [profile, setProfile] = useState(null);
    const [accounts, setAccounts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState('');

    const fetchDashboard = useCallback(async () => {
        try {
            setIsLoading(true);
            setLoadError('');
            const res = await getCustomer();

            console.log("result", res);
            setProfile(res.data.customer);
            setAccounts(res.data.accounts.map(mapAccountToCard));
        } catch (err) {
            setLoadError(err.response?.data?.error || 'Failed to load your dashboard.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDashboard();
    }, [fetchDashboard]);

    return { profile, accounts, isLoading, loadError, refetch: fetchDashboard };
}

