import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    Box,
    Breadcrumbs,
    Typography,
    IconButton,
    Button,
    Stack,
    Grid,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import NavigateNextRoundedIcon from "@mui/icons-material/NavigateNextRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { motion } from "framer-motion";
import styles from "./CustomerAccount.module.css";
import LoadingTab from "@/components/common/LoadingTab";

import CustomerInfo from "@/components/layout/manager/CustomerProfile/CustomerInfo";
import CustomerTabs from "@/components/layout/manager/CustomerAccounts/CustomerTabs";
import CustomerTabContent from "@/components/layout/manager/CustomerAccounts/CustomerTabContent";
// import AccountsOverview from "@/components/layout/manager/CustomerAccounts/AccountsTable";
import { useCustomerProfile } from "@/hooks/admin/useCustomerProfile";
import { useCreateAccount } from "@/hooks/admin/useCustomerAccount";
import { useCustomerTransactions } from "@/hooks/admin/useCustomerTransaction";

const CustomerAccount = () => {
    // Active Tab State (Default set to 1: 'Accounts')
    const [activeTab, setActiveTab] = useState(1);
    const navigate = useNavigate();
    const { customerId } = useParams();

    const profile = useCustomerProfile(customerId);
    const accountCreate = useCreateAccount();
    const customerTransactions = useCustomerTransactions(customerId, {
        enabled: activeTab === 3,
    });

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className={styles.page}
            data-testid="customer-accounts-page"
        >
            {/* Breadcrumbs */}
            <Breadcrumbs
                separator={<NavigateNextRoundedIcon fontSize="small" />}
                className={styles.breadcrumbs}
                sx={{ mb: 1, fontSize: 13 }}
            >
                <Typography className={styles.crumb}>Customer Management</Typography>
                <Typography className={styles.crumb}>Customer Information</Typography>
                <Typography className={styles.crumbActive} fontWeight={600}>
                    Accounts
                </Typography>
            </Breadcrumbs>

            {/* Header Action Row */}
            <Stack
                className={styles.titleRow}
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{
                    width: "100%",
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                    mb: 2.5,
                }}
            >
                <Stack direction="row" alignItems="center" spacing={1}>
                    <IconButton
                        className={styles.backBtn}
                        data-testid="back-btn"
                        onClick={() => navigate(`/manager/customers/${customerId}`)}
                        size="small"
                        sx={{ border: "1px solid #e0e0e0", backgroundColor: "#fff" }}
                    >
                        <ArrowBackRoundedIcon sx={{ fontSize: 20 }} />
                    </IconButton>
                    <Typography variant="h5" fontWeight={700} className={styles.title}>
                        Accounts
                    </Typography>
                </Stack>

                <Stack direction="row" spacing={1.2} alignItems="center">
                    <Button
                        variant="outlined"
                        startIcon={<AddRoundedIcon sx={{ fontSize: 18 }} />}
                        className={styles.outlineBtn}
                        data-testid="create-account-btn"
                        sx={{
                            textTransform: "none",
                            borderRadius: 2,
                            borderColor: "#6200ee",
                            color: "#6200ee",
                            fontWeight: 600,
                        }}
                    >
                        Create New Account
                    </Button>
                </Stack>
            </Stack>

            {/* Dynamic Content Section */}
            {profile.isLoading ? (
                <LoadingTab />
            ) : profile.error ? (
                <Typography color="error">Customer profile details could not be found.</Typography>
            ) : (
                <>
                    {/* Customer Profile Banner Card */}
                    <Box className={styles.section} sx={{ mb: 2.5 }}>
                        <CustomerInfo customer={profile.customer} />
                    </Box>

                    {/* Separated Navigation Tabs Box */}
                    <Box className={styles.section}>
                        <CustomerTabs activeTab={activeTab} onChange={setActiveTab} />
                    </Box>

                    {/* Tab Content Container */}
                    <Box className={styles.section}>
                        <CustomerTabContent
                            activeTab={activeTab}
                            profileData={profile}
                            transactionsState={customerTransactions}
                            
                        />
                    </Box>

                </>
            )}
        </motion.div>
    );
};

export default CustomerAccount;