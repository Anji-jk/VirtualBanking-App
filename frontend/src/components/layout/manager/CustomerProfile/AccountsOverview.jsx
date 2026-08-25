import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Paper,
    Box,
    Typography,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Stack,
    Tooltip,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { motion } from "framer-motion";
import styles from "./AccountsOverview.module.css";
import CreateAccountModal from "./CreateAccountModal";
import StatusBadge from "@/components/common/StatusBadge";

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

const AccountsOverview = ({ accounts = [], customer, isLoading, onAccountCreated, onRefresh }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const navigate = useNavigate();

    const safeAccounts = Array.isArray(accounts) ? accounts : [];
    const displayedAccounts = safeAccounts.slice(0, 3);
    const hasMoreAccounts = safeAccounts.length > 3;

    const handleOpenModal = () => setIsModalOpen(true);
    const handleCloseModal = () => setIsModalOpen(false);

    const handleCreateAccount = async (payload) => {
        if (onAccountCreated) {
            await onAccountCreated(payload, {
                onSuccess: () => {
                    if (onRefresh) onRefresh();
                }
            });
        }
    };

    const handleViewAll = () => {
        navigate(`/manager/customers/${customer?.customerId}/accounts`);
    };

    // Route loan accounts to Loan Details, others to Transactions ───
    const handleViewAccount = (account, customer) => {
        const accountType = account?.accountType?.toLowerCase();

        if (accountType === "loan") {
            // Loan account → show loan requests & details (NOT transactions)
            navigate(`/manager/customers/${customer?.customerId}/loan-accounts/${account?.accountNumber}`, {
                state: { account, customer },
            });
        } else {
            // Savings / Current → show transactions (existing flow)
            navigate(`/manager/customers/${customer?.customerId}/accounts/${account?.accountNumber}`, {
                state: { account, customer },
            });
        }
    };


    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
        >
            <Paper className={styles.card} data-testid="accounts-overview">
                <Box className={styles.header}>
                    <Typography variant="h6" className={styles.title}>
                        Accounts Overview
                    </Typography>

                    <Stack direction="row" spacing={1.5}>
                        <Button
                            variant="text"
                            endIcon={<ArrowForwardRoundedIcon />}
                            onClick={handleViewAll}
                            className={styles.viewAllBtn}
                            data-testid="accounts-view-all-btn"
                        >
                            View All ({safeAccounts.length})
                        </Button>

                        <Button
                            variant="outlined"
                            startIcon={<AddRoundedIcon />}
                            className={styles.newBtn}
                            data-testid="accounts-new-btn"
                            onClick={handleOpenModal}
                        >
                            Create New Account
                        </Button>
                    </Stack>
                </Box>

                <TableContainer className={styles.tableWrap}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Account Number</TableCell>
                                <TableCell>Account Type</TableCell>
                                <TableCell>Balance</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Opened On</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {displayedAccounts.map((a) => {
                                const rawBalance =
                                    a?.SavingsAccount?.currentBalance ??
                                    a?.LoanAccount?.remainingBalance ??
                                    a?.currentBalance ??
                                    0;

                                const accNumber = a?.accountNumber || "N/A";
                                const accType = a?.accountType || "Savings";
                                const isLoan = accType.toLowerCase() === "loan";

                                return (
                                    <TableRow
                                        key={accNumber}
                                        className={styles.row}
                                        data-testid={`account-row-${accNumber}`}
                                    >
                                        <TableCell className={styles.mono}>{accNumber}</TableCell>

                                        <TableCell>
                                            <StatusBadge value={`${accType} account`} />
                                        </TableCell>

                                        <TableCell>
                                            <Box className={styles.balanceCell}>
                                                <Typography className={styles.balance}>
                                                    {formatCurrency(rawBalance, a?.currency)}
                                                </Typography>
                                                {isLoan && (
                                                    <Typography variant="caption" color="text.secondary" fontSize={11}>
                                                        (Outstanding)
                                                    </Typography>
                                                )}
                                            </Box>
                                        </TableCell>

                                        <TableCell>
                                            <StatusBadge value={a?.status} />
                                        </TableCell>

                                        <TableCell>{formatDate(a?.createdAt)}</TableCell>

                                        <TableCell>
                                            <Stack direction="row" spacing={0.5}>
                                                <Tooltip title={isLoan ? "View Loan Details" : "View Transactions"}>
                                                    <IconButton size="small" className={styles.viewBtn} onClick={() => handleViewAccount(a, customer)}>
                                                        <VisibilityRoundedIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Edit">
                                                    <IconButton size="small" className={styles.editBtn}>
                                                        <EditRoundedIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Delete">
                                                    <IconButton size="small" className={styles.deleteBtn}>
                                                        <DeleteRoundedIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                            </Stack>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>

                <Box className={styles.footer}>
                    <Typography className={styles.footerText}>
                        Showing {displayedAccounts.length > 0 ? 1 : 0} to{" "}
                        {displayedAccounts.length} of {safeAccounts.length} accounts
                    </Typography>
                </Box>

                <CreateAccountModal
                    open={isModalOpen}
                    onClose={handleCloseModal}
                    onSubmit={handleCreateAccount}
                    customerId={customer?.customerId}
                    isLoading={isLoading}
                />
            </Paper>
        </motion.div>
    );
};

export default AccountsOverview;