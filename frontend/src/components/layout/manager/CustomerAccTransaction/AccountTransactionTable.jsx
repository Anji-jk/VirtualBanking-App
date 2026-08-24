import React, { useState } from "react";
import {
    Box,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    IconButton,
    Tooltip,
    CircularProgress,
} from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import PaginationBar from "@/components/common/PaginationBar";
import ExportStatementModal from "./ExportStatementModal";
import TransactionFilterBar from "./TransactionFilterBar";
import styles from "./AccountTransactionTable.module.css";

const AccountTransactionsTable = ({ accountNumber, transactions: transactionState }) => {
    const {
        transactions: apiTransactions = [],
        totalCount = 0,
        loading = false,
        page = 1,
        rowsPerPage = 10,
        searchTerm = "",
        dateFilter = "ThisMonth",
        customStartDate = "",
        customEndDate = "",
        transactionType = "All",
        status = "All",
        setPage,
        setRowsPerPage,
        setCustomStartDate,
        setCustomEndDate,
        handleSearchChange,
        handleDateFilterChange,
        handleTransactionTypeChange,
        handleStatusChange,
    } = transactionState || {};

    const [isExportOpen, setIsExportOpen] = useState(false);

    // Format ISO string date to readable string
    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });
    };

    return (

        <Box className={styles.tableContainer}>

            <TransactionFilterBar
                searchTerm={searchTerm}
                onSearchChange={handleSearchChange}
                dateFilter={dateFilter}
                customStartDate={customStartDate}
                customEndDate={customEndDate}
                onDateFilterChange={handleDateFilterChange}
                onCustomStartChange={setCustomStartDate}
                onCustomEndChange={setCustomEndDate}
                transactionType={transactionType}
                onTransactionTypeChange={handleTransactionTypeChange}
                status={status}
                onStatusChange={handleStatusChange}
                onExportClick={() => setIsExportOpen(true)}
            />
                {/* Modularized Filter Bar */}


                {/* Main Table */}
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell className={styles.tableHeaderCell}>Date & Time</TableCell>
                                <TableCell className={styles.tableHeaderCell}>Description</TableCell>
                                <TableCell className={styles.tableHeaderCell}>Reference No.</TableCell>
                                <TableCell className={styles.tableHeaderCell}>Type</TableCell>
                                <TableCell className={styles.tableHeaderCell}>Amount</TableCell>
                                <TableCell className={styles.tableHeaderCell}>Balance After</TableCell>
                                <TableCell className={styles.tableHeaderCell}>Channel</TableCell>
                                <TableCell className={styles.tableHeaderCell}>Status</TableCell>
                                <TableCell align="center" className={styles.tableHeaderCell}>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {loading ? (
                                <TableRow>
                                    <TableCell colSpan={9} align="center" sx={{ py: 6 }}>
                                        <CircularProgress size={32} />
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                            Loading transactions...
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            ) : apiTransactions.length > 0 ? (
                                apiTransactions.map((row) => {
                                    const isPositive = ['deposit', 'credit'].includes(row.transactionType?.toLowerCase());
                                    const rawAmount = Number(row.amount) || 0;
                                    const balance = Number(row.balanceAfter) || 0;

                                    return (
                                        <TableRow key={row.transactionId || row.id} hover>
                                            <TableCell className={styles.tableCell}>
                                                {formatDate(row.createdAt || row.date)}
                                            </TableCell>

                                            <TableCell className={styles.tableCell} sx={{ fontWeight: 500 }}>
                                                {row.description || row.desc || "N/A"}
                                            </TableCell>

                                            <TableCell className={styles.refCell}>
                                                {row.referenceNumber || row.ref}
                                            </TableCell>

                                            <TableCell>
                                                <Chip
                                                    label={row.transactionType?.toUpperCase() || row.type}
                                                    size="small"
                                                    className={isPositive ? styles.creditBadge : styles.debitBadge}
                                                />
                                            </TableCell>

                                            <TableCell className={isPositive ? styles.amountCredit : styles.amountDebit}>
                                                {isPositive ? `+₹${rawAmount.toLocaleString("en-IN")}` : `-₹${Math.abs(rawAmount).toLocaleString("en-IN")}`}
                                            </TableCell>

                                            <TableCell className={styles.balanceCell}>
                                                ₹{balance.toLocaleString("en-IN")}
                                            </TableCell>

                                            <TableCell className={styles.tableCell} sx={{ color: "text.secondary" }}>
                                                {row.channel}
                                            </TableCell>

                                            <TableCell>
                                                <Chip
                                                    label={row.status || 'completed'}
                                                    size="small"
                                                    color={row.status === 'failed' ? 'error' : 'success'}
                                                    variant="outlined"
                                                />
                                            </TableCell>

                                            <TableCell align="center">
                                                <Tooltip title="View Details">
                                                    <IconButton size="small" className={styles.actionBtn}>
                                                        <VisibilityOutlinedIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={9} align="center" sx={{ py: 4, color: "#64748B" }}>
                                        No transactions found for the selected filters.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>

                {/* Pagination Footer */}
                <PaginationBar
                    page={page}
                    rowsPerPage={rowsPerPage}
                    totalCount={totalCount}
                    onPageChange={setPage}
                    onRowsPerPageChange={(newSize) => {
                        setRowsPerPage?.(newSize);
                        setPage?.(1);
                    }}
                />

                {/* Export Statement Modal */}
                <ExportStatementModal
                    open={isExportOpen}
                    onClose={() => setIsExportOpen(false)}
                    accountNumber={accountNumber}
                />
            </Box>


    );
};

export default AccountTransactionsTable;