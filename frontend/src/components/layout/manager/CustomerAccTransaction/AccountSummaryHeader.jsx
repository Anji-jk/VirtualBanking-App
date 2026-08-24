import React from "react";
import { Paper, Box, Avatar, Typography, Chip, Stack, Grid } from "@mui/material";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import { motion } from "framer-motion";

import styles from "./AccountSummaryHeader.module.css";

const formatDate = (iso) => {
    if (!iso) return "N/A";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    const day = String(d.getDate()).padStart(2, "0");
    const month = d.toLocaleString("en-US", { month: "short" });
    return `${day} ${month} ${d.getFullYear()}`;
};

const formatCurrency = (val) => {
    if (val === undefined || val === null) return "₹0.00";
    return `₹${Number(val).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;
};

const AccountSummaryHeader = ({ account, customer }) => {
    if (!account) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
        >
            <Paper className={styles.card} elevation={0} data-testid="account-summary-card">
                <Grid container spacing={2} alignItems="center">

                    {/* Section 1: Customer Info Header */}
                    <Grid size={{ xs: 12, md: 3.5 }}>
                        <Stack direction="row" spacing={2} alignItems="center">
                            <Box className={styles.avatarWrap}>
                                <Avatar

                                    className={styles.avatar}
                                >
                                    {customer?.firstName?.[0]?.toUpperCase()}
                                </Avatar>
                                {/* <Box className={styles.onlineDot} /> */}
                            </Box>

                            <Box>
                                <Stack direction="row" alignItems="center" spacing={1}>
                                    <Typography variant="h6" className={styles.name}>
                                        {customer?.firstName} {customer?.lastName}
                                    </Typography>
                                    <Chip
                                        label={account?.status || "Active"}
                                        size="small"
                                        className={styles.activeChip}
                                    />
                                </Stack>

                                <Typography className={styles.subLabel}>Customer ID</Typography>
                                <Typography className={styles.custId}>
                                    {customer?.customerCode || "CUST100001"}
                                </Typography>

                                <Stack direction="row" spacing={0.8} alignItems="center" className={styles.phoneRow}>
                                    <PhoneOutlinedIcon sx={{ fontSize: 14, color: "#6b21a8" }} />
                                    <Typography className={styles.phoneText}>
                                        {customer?.phoneNumber || "+91 98765 43210"}
                                    </Typography>
                                </Stack>
                            </Box>
                        </Stack>
                    </Grid>

                    {/* Section 2: Account Number & Type */}
                    <Grid size={{ xs: 12, md: 3 }} className={styles.dividerCol}>
                        <Stack direction="row" spacing={1.5} alignItems="flex-start" className={styles.infoRow}>
                            <Box className={styles.iconWrap}>
                                <AccountBalanceOutlinedIcon fontSize="small" sx={{ color: "#6b21a8" }} />
                            </Box>
                            <Box>
                                <Typography className={styles.label}>Account Number</Typography>
                                <Typography className={styles.value}>
                                    {account?.accountNumber || "5010 1234 5678"}
                                </Typography>
                                <Typography className={styles.label} sx={{ mt: 1 }}>Account Type</Typography>
                                <Chip
                                    label={account?.accountType || "Savings Account"}
                                    size="small"
                                    className={styles.typeChip}
                                />
                            </Box>
                        </Stack>
                    </Grid>

                    {/* Section 3: Branch & Account Status */}
                    <Grid size={{ xs: 12, md: 3 }} className={styles.dividerCol}>
                        <Stack spacing={1.5}>
                            <Stack direction="row" spacing={1.5} alignItems="flex-start" className={styles.infoRow}>
                                <Box className={styles.iconWrap}>
                                    <LocationOnOutlinedIcon fontSize="small" sx={{ color: "#6b21a8" }} />
                                </Box>
                                <Box>
                                    <Typography className={styles.label}>Branch</Typography>
                                    <Typography className={styles.value}>
                                        {account?.branch || "Main Branch , bengaluru"}
                                    </Typography>
                                </Box>
                            </Stack>

                            <Stack direction="row" spacing={1.5} alignItems="flex-start" className={styles.infoRow}>
                                <Box className={styles.iconWrap}>
                                    <VerifiedUserOutlinedIcon fontSize="small" sx={{ color: "#6b21a8" }} />
                                </Box>
                                <Box>
                                    <Typography className={styles.label}>Account Status</Typography>
                                    <Chip
                                        label={account?.status || "Active"}
                                        size="small"
                                        className={styles.typeChip}
                                    />
                                </Box>
                            </Stack>
                        </Stack>
                    </Grid>

                    {/* Section 4: Balance & Opened On */}
                    {/* Section 4: Balance & Opened On */}
                    <Grid size={{ xs: 12, md: 2.5 }} className={styles.dividerCol}>
                        <Stack spacing={1.5}>
                            <Stack direction="row" spacing={1.5} alignItems="flex-start" className={styles.infoRow}>
                                <Box className={styles.iconWrap}>
                                    <AccountBalanceWalletOutlinedIcon fontSize="small" sx={{ color: "#6b21a8" }} />
                                </Box>
                                <Box>
                                    <Typography className={styles.label}>Balance</Typography>
                                    <Typography className={styles.balanceValue}>
                                        {formatCurrency(
                                            account?.SavingsAccount?.currentBalance ?? 0
                                        )}
                                    </Typography>
                                </Box>
                            </Stack>

                            <Stack direction="row" spacing={1.5} alignItems="flex-start" className={styles.infoRow}>
                                <Box className={styles.iconWrap}>
                                    <CalendarTodayOutlinedIcon fontSize="small" sx={{ color: "#6b21a8" }} />
                                </Box>
                                <Box>
                                    <Typography className={styles.label}>Opened On</Typography>
                                    <Typography className={styles.value}>
                                        {formatDate(account?.createdAt || account?.openedOn)}
                                    </Typography>
                                </Box>
                            </Stack>
                        </Stack>
                    </Grid>

                </Grid>
            </Paper>
        </motion.div>
    );
};

export default AccountSummaryHeader;