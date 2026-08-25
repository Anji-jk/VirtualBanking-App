import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
    Box,
    Breadcrumbs,
    Typography,
    IconButton,
    Button,
    Stack,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import NavigateNextRoundedIcon from "@mui/icons-material/NavigateNextRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { motion } from "framer-motion";
import LoadingTab from "@/components/common/LoadingTab";
import Toast from "@/components/common/Toast";

import { useLoanAccountDetails } from "@/hooks/admin/useLoanAccountDetails";
import { useCustomerProfile } from "../../../hooks/admin/useCustomerProfile";
import { useLoanRequests } from "@/hooks/admin/useLoanRequests";
import { useCreateLoanRequest } from "@/hooks/admin/useCreateLoanRequest";

import AccountSummaryHeader from "../../../components/layout/manager/CustomerAccTransaction/AccountSummaryHeader";
import LoanOverviewCard from "@/components/layout/manager/loanAccounts/LoanOverviewCard";
import LoanSummaryCards from "@/components/layout/manager/loanAccounts/LoanSummaryCards";
import LoanRequestTable from "@/components/layout/manager/loanAccounts/LoanRequestTable";
import CreateLoanRequestModal from "@/components/layout/manager/loanAccounts/CreateLoanRequestModal";

const LoanAccountDetails = () => {
    const { accountNumber: loanAccountId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    // Customer data passed from AccountsOverview via navigate state
    const { customer, account } = location.state || {};
    const customerId = customer?.customerId;

    const { loanAccount, isLoading: detailsLoading, error: detailsError } = useLoanAccountDetails(loanAccountId);
    const { requests, isLoading: requestsLoading, error: requestsError, refetch: refetchRequests } = useLoanRequests(loanAccountId);
    const { submitRequest, isLoading: createLoading } = useCreateLoanRequest();
    const profile = useCustomerProfile(customerId);

    // Extract customerId from loanAccount data (fallback to state customer)

    // Backend service: submitLoanRequest(customerId, { loanTypeId, requestedAmount, tenureMonths })
    const handleCreateRequest = async (payload) => {
        if (!customerId) {
            Toast.error('Customer ID not available');
            return;
        }
        await submitRequest(customerId, payload, {
            onSuccess: () => {
                refetchRequests();
            },
        });
    };

    const isLoading = detailsLoading || requestsLoading;
    const error = detailsError || requestsError;

    const handleBack = () => {
        if (customer?.customerId) {
            navigate(`/manager/customers/${customer.customerId}/accounts`);
        } else {
            navigate(-1);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            style={{ padding: "24px" }}
        >
            <Breadcrumbs
                separator={<NavigateNextRoundedIcon fontSize="small" />}
                sx={{ mb: 1, fontSize: 13 }}
            >
                {customer && (
                    <Typography
                        sx={{ fontSize: 13, color: "#6c757d", cursor: "pointer" }}
                        onClick={() => navigate("/manager/customers")}
                    >
                        Customer Management
                    </Typography>
                )}

                {customer && (
                    <Typography
                        sx={{ fontSize: 13, color: "#6c757d", cursor: "pointer" }}
                        onClick={() => navigate(`/manager/customers/${customer.customerId}/accounts`)}
                    >
                        Accounts
                    </Typography>
                )}

                {!customer && (
                    <Typography sx={{ fontSize: 13, color: "#6c757d" }}>
                        Loan Account
                    </Typography>
                )}

                <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                    Account Details
                </Typography>
            </Breadcrumbs>

            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{
                    width: "100%",
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                    mb: 3,
                }}
            >
                <Stack direction="row" alignItems="center" spacing={1}>
                    <IconButton
                        onClick={handleBack}
                        size="small"
                        sx={{ border: "1px solid #e0e0e0", backgroundColor: "#fff" }}
                    >
                        <ArrowBackRoundedIcon sx={{ fontSize: 20 }} />
                    </IconButton>
                    <Typography variant="h5" fontWeight={700}>
                        Loan Account Details
                    </Typography>
                </Stack>

                <Button
                    variant="outlined"
                    startIcon={<AddRoundedIcon sx={{ fontSize: 18 }} />}
                    onClick={() => setIsCreateModalOpen(true)}
                    sx={{
                        textTransform: "none",
                        borderRadius: "10px",
                        borderColor: "#6200ee",
                        color: "#6200ee",
                        fontWeight: 600,
                    }}
                >
                    Create Loan Request
                </Button>
            </Stack>

            {isLoading ? (
                <LoadingTab />
            ) : error ? (
                <Typography color="error">{error}</Typography>
            ) : (
                <Stack spacing={3}>
                    {/* <LoanOverviewCard loanAccount={loanAccount} /> */}
                    <AccountSummaryHeader account={loanAccount} customer={customer} />
                    <LoanSummaryCards loanAccount={loanAccount} emis={[]} />

                    <Box>
                        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                            Loan Requests
                        </Typography>
                        <Box
                            sx={{
                                bgcolor: "#fff",
                                borderRadius: "10px",
                                boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                                overflow: "hidden",
                            }}
                        >
                            <LoanRequestTable
                                requests={requests}
                                loanAccountId={loanAccountId}
                            />
                        </Box>
                    </Box>
                </Stack>
            )}

            <CreateLoanRequestModal
                open={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onSubmit={handleCreateRequest}
                isLoading={createLoading}
                // customerAccounts={customer?.Accounts || loanAccount?.Account?.Customer?.Accounts || []}
                customerAccounts={profile.accounts}
            />
        </motion.div>
    );
};

export default LoanAccountDetails;