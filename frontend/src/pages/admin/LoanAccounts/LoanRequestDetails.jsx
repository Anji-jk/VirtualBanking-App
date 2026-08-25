import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    Box,
    Breadcrumbs,
    Typography,
    IconButton,
    Stack,
    Card,
    CardContent,
    Grid,
    Button,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import NavigateNextRoundedIcon from "@mui/icons-material/NavigateNextRounded";
import { motion } from "framer-motion";
import LoadingTab from "@/components/common/LoadingTab";
import StatusBadge from "@/components/common/StatusBadge";

import { useLoanAccountDetails } from "@/hooks/admin/useLoanAccountDetails";
import { useLoanRequests } from "../../../hooks/admin/useLoanRequests";
import { useEmiSchedule } from "@/hooks/admin/useEmiSchedule";
import { useApproveLoan } from "@/hooks/admin/useApproveLoan";

import EmiScheduleTable from "@/components/layout/manager/loanAccounts/EmiScheduleTable";
import ApproveLoanModal from "@/components/layout/manager/loanAccounts/ApproveLoanModal";

const formatCurrency = (amount, currency = "INR") => {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: currency,
        minimumFractionDigits: 2,
    }).format(parseFloat(amount) || 0);
};

const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const InfoItem = ({ label, value, highlight = false }) => (
    <Box>
        <Typography variant="caption" color="text.secondary" fontWeight={500}>
            {label}
        </Typography>
        <Typography
            variant="body1"
            fontWeight={highlight ? 700 : 600}
            color={highlight ? "primary" : "text.primary"}
            sx={{ mt: 0.3 }}
        >
            {value}
        </Typography>
    </Box>
);

const LoanRequestDetails = () => {
    const { loanAccountId, requestId } = useParams();
    const navigate = useNavigate();
    const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);

    const { loanAccount, isLoading: accountLoading } = useLoanAccountDetails(loanAccountId);

    const { emis, isLoading: emisLoading, payEmiInstallment } = useEmiSchedule(loanAccountId);

    const { approve, reject, isLoading: actionLoading } = useApproveLoan();

    // Destructure custom hook state
    const { requests, isLoading: requestsLoading } = useLoanRequests(loanAccountId);

    // Find the specific request by requestId from the requests array
    const request = Array.isArray(requests)
        ? requests.find((r) => String(r.requestId) === String(requestId))
        : null;

    const isLoading = accountLoading || emisLoading || requestsLoading;

    const handleApprove = async () => {
        await approve(requestId, {
            onSuccess: () => {
                setIsApproveModalOpen(false);
                window.location.reload();
            },
        });
    };

    const handleReject = async (reason) => {
        await reject(requestId, reason, {
            onSuccess: () => {
                setIsApproveModalOpen(false);
                window.location.reload();
            },
        });
    };

    const handlePayEmi = async (scheduleId) => {
        await payEmiInstallment(scheduleId);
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
                <Typography
                    sx={{ fontSize: 13, color: "#6c757d", cursor: "pointer" }}
                    onClick={() => navigate(`/manager/loan-accounts/${loanAccountId}`)}
                >
                    Account Details
                </Typography>
                <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                    Request Details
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
                        onClick={() => navigate(`/manager/loan-accounts/${loanAccountId}`)}
                        size="small"
                        sx={{ border: "1px solid #e0e0e0", backgroundColor: "#fff" }}
                    >
                        <ArrowBackRoundedIcon sx={{ fontSize: 20 }} />
                    </IconButton>
                    <Typography variant="h5" fontWeight={700}>
                        Loan Request Details
                    </Typography>
                </Stack>

                {request?.status === "pending" && (
                    <Button
                        variant="contained"
                        onClick={() => setIsApproveModalOpen(true)}
                        sx={{
                            textTransform: "none",
                            borderRadius: 2,
                            bgcolor: "#7e22ce",
                            fontWeight: 600,
                            "&:hover": { bgcolor: "#6b21a8" },
                        }}
                    >
                        Review Request
                    </Button>
                )}
            </Stack>

            {isLoading ? (
                <LoadingTab />
            ) : !request ? (
                <Typography color="error">Loan request not found.</Typography>
            ) : (
                <Stack spacing={3}>
                    <Card sx={{ borderRadius: 3, boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}>
                        <CardContent sx={{ p: 3 }}>
                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={1.5}
                                sx={{ mb: 2.5 }}
                            >
                                <Typography variant="h6" fontWeight={700}>
                                    Request #{request.requestId}
                                </Typography>
                                <StatusBadge value={request.status} />
                            </Stack>

                            <Grid container spacing={3}>
                                <Grid item xs={12} sm={6} md={3}>
                                    <InfoItem label="Loan Type" value={request.LoanType?.typeName || "N/A"} />
                                </Grid>
                                <Grid item xs={12} sm={6} md={3}>
                                    <InfoItem
                                        label="Requested Amount"
                                        value={formatCurrency(request.requestedAmount)}
                                        highlight
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6} md={3}>
                                    <InfoItem
                                        label="Approved Amount"
                                        value={
                                            request.status === "approved"
                                                ? formatCurrency(request.requestedAmount)
                                                : "—"
                                        }
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6} md={3}>
                                    <InfoItem label="Interest Rate" value={`${request.LoanType?.fixedInterestRate || "N/A"}%`} />
                                </Grid>
                                <Grid item xs={12} sm={6} md={3}>
                                    <InfoItem label="Tenure" value={`${request.tenureMonths} Months`} />
                                </Grid>
                                <Grid item xs={12} sm={6} md={3}>
                                    <InfoItem label="Monthly EMI" value={formatCurrency(request.calculatedEmi)} />
                                </Grid>
                                <Grid item xs={12} sm={6} md={3}>
                                    <InfoItem
                                        label="Outstanding Balance"
                                        value={formatCurrency(loanAccount?.remainingBalance)}
                                    />
                                </Grid>
                                <Grid item xs={12} sm={6} md={3}>
                                    <InfoItem label="Applied Date" value={formatDate(request.createdAt)} />
                                </Grid>
                            </Grid>

                            {request.rejectionReason && (
                                <Box sx={{ mt: 2 }}>
                                    <Typography variant="caption" color="error" fontWeight={500}>
                                        Rejection Reason
                                    </Typography>
                                    <Typography variant="body2" color="error" sx={{ mt: 0.3 }}>
                                        {request.rejectionReason}
                                    </Typography>
                                </Box>
                            )}
                        </CardContent>
                    </Card>

                    {request.status === "approved" && (
                        <Box>
                            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                                EMI Schedule
                            </Typography>
                            <Box
                                sx={{
                                    bgcolor: "#fff",
                                    borderRadius: 3,
                                    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                                    overflow: "hidden",
                                }}
                            >
                                <EmiScheduleTable
                                    emis={emis}
                                    loanAccountId={loanAccountId}
                                    requestId={requestId}
                                    onPayEmi={handlePayEmi}
                                />
                            </Box>
                        </Box>
                    )}
                </Stack>
            )}

            <ApproveLoanModal
                open={isApproveModalOpen}
                onClose={() => setIsApproveModalOpen(false)}
                request={request}
                onApprove={handleApprove}
                onReject={handleReject}
                isLoading={actionLoading}
            />
        </motion.div>
    );
};

export default LoanRequestDetails;