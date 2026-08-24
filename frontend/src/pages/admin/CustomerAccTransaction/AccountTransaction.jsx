import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Box, Stack, Typography, Button, Paper, IconButton } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

import AccountSummaryHeader from "@/components/layout/manager/CustomerAccTransaction/AccountSummaryHeader";
import TransactionActions from "@/components/layout/manager/CustomerAccTransaction/TransactionActions";
import AccountTransactionsTable from "@/components/layout/manager/CustomerAccTransaction/AccountTransactionTable";

import { SendMoneyModal } from "@/components/layout/manager/CustomerAccTransaction/ActionsModals/SendMoneyModal";
import { AddMoneyModal } from "@/components/layout/manager/CustomerAccTransaction/ActionsModals/AddMoneyModal";
import { useAccountTransactions } from "@/hooks/admin/useAccountTransaction";
import styles from "./AccountTransaction.module.css";

const AccountTransaction = () => {
    const [currentTab, setCurrentTab] = useState("transactions");
    const location = useLocation();
    const navigate = useNavigate();

    const [accountData, setAccountData] = useState(location.state?.account || null);
    const customer = location.state?.customer || null;

    const transactionState = useAccountTransactions(accountData?.accountNumber);
    const getAccountBalance = (accountObj) => {
        if (!accountObj) return undefined;

        // Check top-level first
        if (accountObj.currentBalance !== undefined) return accountObj.currentBalance;

        // Search child objects dynamically
        const childObj = Object.values(accountObj).find(
            (val) => val && typeof val === "object" && "currentBalance" in val
        );

        return childObj ? childObj.currentBalance : undefined;
    };

    // 2. Dynamically update currentBalance wherever it resides in accountObj
    const updateAccountBalance = (accountObj, newBalance) => {
        if (!accountObj) return accountObj;

        // Update top-level if present
        if ("currentBalance" in accountObj) {
            return { ...accountObj, currentBalance: newBalance };
        }

        // Find and update inside child object dynamically
        const childKey = Object.keys(accountObj).find(
            (key) => accountObj[key] && typeof accountObj[key] === "object" && "currentBalance" in accountObj[key]
        );

        if (childKey) {
            return {
                ...accountObj,
                [childKey]: {
                    ...accountObj[childKey],
                    currentBalance: newBalance,
                },
            };
        }

        return accountObj;
    };
    // Wrapper to update state after a successful transaction
    const handleSendMoneySuccess = async (formData) => {

        // 1. Execute hook transaction logic (which returns response object)
        const res = await transactionState.handleSendMoney(formData, accountData?.accountNumber);
        // 2. Extract new balance directly from backend response
        const newBalance = res?.sourceBalanceAfter;
        const prevBalance = getAccountBalance(accountData);

        if (newBalance != undefined && newBalance !== prevBalance) {
            setAccountData((prev) => updateAccountBalance(prev, newBalance));
        }
    };

    const handleAddMoneySuccess = async (formData) => {
        // 1. Execute hook transaction logic (returns response object)
        const res = await transactionState.handleAddMoney(formData);

        // 2. Extract new balance directly from backend response (checks common response keys)
        const newBalance = res?.balanceAfter ;
        const prevBalance = getAccountBalance(accountData);

        // 3. Update parent account state dynamically if balance changed
        if (newBalance !== undefined && newBalance !== prevBalance) {
            setAccountData((prev) => updateAccountBalance(prev, newBalance));
        }
    };




    return (
        <Stack spacing={2.5} sx={{ width: "100%" }}>
            {/* Top Header */}
            <Box className={styles.topHeader}>
                <Box>
                    <Typography className={styles.breadcrumb}>
                        Customer Management &gt; Customer Information &gt; Accounts &gt; Transactions
                    </Typography>
                </Box>
            </Box>

            {/* Header Action Row */}
            <Stack
                className={styles.titleRow}
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{
                    width: "100%",
                    justify: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                    mb: 2.5,
                }}
            >
                <Stack direction="row" alignItems="center" spacing={1}>
                    <IconButton
                        className={styles.backBtn}
                        data-testid="back-btn"
                        onClick={() => navigate(`/manager/customers/${customer?.customerId}/accounts`)}
                        size="small"
                        sx={{ border: "1px solid #e0e0e0", backgroundColor: "#fff" }}
                    >
                        <ArrowBackRoundedIcon sx={{ fontSize: 20 }} />
                    </IconButton>
                    <Typography className={styles.pageTitle}>Accounts Transactions</Typography>
                </Stack>
            </Stack>

            {/* Account Info Summary Card - Fixed to use accountData */}
            <AccountSummaryHeader account={accountData} customer={customer} />

            {/* Transaction Action Cards */}
            <TransactionActions
                onSendMoney={() => transactionState.setIsSendMoneyOpen(true)}
                onAddMoney={() => transactionState.setIsAddMoneyOpen(true)}
            />

            {/* Main Container Card */}
            <Paper className={styles.mainContentCard} elevation={0}>
                {/* Navigation Tabs */}
                <Stack direction="row" spacing={4} px={3} className={styles.tabHeader}>
                    {["Transactions", "Documents"].map((tab) => {
                        const key = tab.toLowerCase().replace(/\s+/g, "");
                        const isActive = currentTab === key;

                        return (
                            <Box
                                key={key}
                                py={2}
                                className={`${styles.tabItem} ${isActive ? styles.activeTab : ""}`}
                                onClick={() => setCurrentTab(key)}
                            >
                                <Typography variant="body2" component="span" fontWeight={600}>
                                    {tab}
                                </Typography>
                            </Box>
                        );
                    })}
                </Stack>

                {/* Tab Routing */}
                {currentTab === "transactions" && (
                    <AccountTransactionsTable accountNumber={accountData?.accountNumber} transactions={transactionState} />
                )}

                {/* {currentTab === "accountdetails" && (
                    <Box p={3}>
                        <Typography variant="body2" color="text.secondary">
                            Account Details Content
                        </Typography>
                    </Box>
                )} */}

                {currentTab === "documents" && (
                    <Box p={3}>
                        <Typography variant="body2" color="text.secondary">
                            Documents Content
                        </Typography>
                    </Box>
                )}
            </Paper>

            {/* Render Modals Controlled by Hook State */}
            <SendMoneyModal
                open={transactionState.isSendMoneyOpen}
                onClose={() => transactionState.setIsSendMoneyOpen(false)}
                onSuccess={handleSendMoneySuccess}
            />

            <AddMoneyModal
                accountNumber={accountData?.accountNumber}
                customerName={`${customer?.firstName} ${customer?.lastName}`}
                open={transactionState.isAddMoneyOpen}
                onClose={() => transactionState.setIsAddMoneyOpen(false)}
                onSuccess={handleAddMoneySuccess} />


        </Stack>
    );
};

export default AccountTransaction;