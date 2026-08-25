import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Breadcrumbs, Typography, IconButton, Button, Stack, Grid } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import NavigateNextRoundedIcon from "@mui/icons-material/NavigateNextRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import AcUnitRoundedIcon from "@mui/icons-material/AcUnitRounded";
import LockOpenRoundedIcon from "@mui/icons-material/LockOpenRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import { motion } from "framer-motion";
import styles from "./CustomerInformation.module.css";
import LoadingTab from "@/components/common/LoadingTab";

import CustomerInfo from "@/components/layout/manager/CustomerProfile/CustomerInfo";
import CustomerStats from "@/components/layout/manager/CustomerProfile/CustomerStats";
import AccountsOverview from "@/components/layout/manager/CustomerProfile/AccountsOverview";
import AddressCard from "@/components/layout/manager/CustomerProfile/AddressCard";
import ConfirmFreezeModal from "@/components/layout/manager/CustomerManagement/ConfirmFreezeModal";
import { useCustomerProfile } from "@/hooks/admin/useCustomerProfile";
import { useCreateAccount } from "@/hooks/admin/useCustomerAccount";
import { useCustomerManagement } from "@/hooks/admin/useCustomerManagement";

const CustomerInformation = () => {
    const navigate = useNavigate();
    const { customerId } = useParams();

    const { 
        customer, 
        accounts, 
        isLoading, 
        isUpdating, 
        loadError, 
        refetch, 
        isEditing,
        formData,
        startEditing,
        cancelEditing,
        handleFormChange,
        saveProfile 
    } = useCustomerProfile(customerId);


    const { handleFreezeCustomer, handleUnfreezeCustomer } = useCustomerManagement();
    const accountCreate = useCreateAccount();

    const [isFreezeModalOpen, setIsFreezeModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const isCustomerFrozen = customer?.status?.toLowerCase() === "suspended";

    const handleOpenFreezeModal = () => setIsFreezeModalOpen(true);
    const handleCloseFreezeModal = () => {
        if (!isSubmitting) setIsFreezeModalOpen(false);
    };

    const handleConfirmAction = async () => {
        setIsSubmitting(true);
        try {
            if (isCustomerFrozen) {
                await handleUnfreezeCustomer(customerId);
            } else {
                await handleFreezeCustomer(customerId);
            }
            if (refetch) await refetch();
        } catch (error) {
            console.error("Failed to change customer status:", error);
        } finally {
            setIsSubmitting(false);
            setIsFreezeModalOpen(false);
        }
    };

    const customerFullName = customer
        ? `${customer.firstName || ""} ${customer.lastName || ""}`.trim()
        : "";

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className={styles.page}
            data-testid="customer-profile-page"
        >
            <Breadcrumbs separator={<NavigateNextRoundedIcon fontSize="small" />} className={styles.breadcrumbs}>
                <Typography className={styles.crumb}>Customer Management</Typography>
                <Typography className={styles.crumbActive}>Customer Information</Typography>
            </Breadcrumbs>

            <Stack
                className={styles.titleRow}
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{
                    width: "100%",
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                }}
            >
                <Stack direction="row" alignItems="center" spacing={1}>
                    <IconButton className={styles.backBtn} onClick={() => navigate("/manager/customers")} size="small">
                        <ArrowBackRoundedIcon sx={{ fontSize: 20 }} />
                    </IconButton>
                    <Typography variant="h5" className={styles.title}>
                        Customer Information
                    </Typography>
                </Stack>

                <Stack direction="row" spacing={1.2} alignItems="center">
                    {isEditing ? (
                        <>
                            <Button
                                variant="outlined"
                                className={styles.outlineBtn}
                                onClick={cancelEditing}
                                disabled={isUpdating}
                            >
                                Cancel
                            </Button>
                            <Button
                                variant="contained"
                                className={styles.outlineBtn}
                                sx={{color:"primary.main"}}
                                startIcon={<SaveRoundedIcon sx={{ fontSize: 16 }} />}
                                onClick={saveProfile}
                                disabled={isUpdating}
                            >
                                {isUpdating ? "Saving..." : "Save Changes"}
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button
                                variant="outlined"
                                startIcon={<EditRoundedIcon sx={{ fontSize: 16 }} />}
                                className={styles.outlineBtn}
                                onClick={startEditing}
                            >
                                Edit Customer
                            </Button>

                            <Button
                                variant="outlined"
                                color={isCustomerFrozen ? "success" : "error"}
                                startIcon={
                                    isCustomerFrozen ? (
                                        <LockOpenRoundedIcon sx={{ fontSize: 16 }} />
                                    ) : (
                                        <AcUnitRoundedIcon sx={{ fontSize: 16 }} />
                                    )
                                }
                                className={styles.outlineBtn}
                                onClick={handleOpenFreezeModal}
                                disabled={isLoading}
                            >
                                {isCustomerFrozen ? "Unfreeze Customer" : "Freeze Customer"}
                            </Button>
                        </>
                    )}
                </Stack>
            </Stack>

            {isLoading ? (
                <LoadingTab />
            ) : loadError ? (
                <Typography>{loadError}</Typography>
            ) : (
                <>
                    <Box className={styles.section}>
                        <CustomerInfo
                            customer={customer}
                            isEditing={isEditing}
                            formData={formData}
                            onFormChange={handleFormChange}
                        />
                    </Box>

                    <Box className={styles.section}>
                        <CustomerStats accounts={accounts} />
                    </Box>

                    <Box className={styles.section}>
                        <Grid container spacing={2.5}>
                            <Grid size={{ xs: 12, lg: 8 }}>
                                <AccountsOverview
                                    accounts={accounts}
                                    customer={customer}
                                    onAccountCreated={accountCreate.createAccount}
                                    onRefresh={refetch}
                                    isLoading={accountCreate.isLoading}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, lg: 4 }}>
                                <AddressCard customer={customer} />
                            </Grid>
                        </Grid>
                    </Box>
                </>
            )}

            <ConfirmFreezeModal
                open={isFreezeModalOpen}
                onClose={handleCloseFreezeModal}
                onConfirm={handleConfirmAction}
                customerName={customerFullName}
                isFrozen={isCustomerFrozen}
                isLoading={isSubmitting}
            />
        </motion.div>
    );
};

export default CustomerInformation;