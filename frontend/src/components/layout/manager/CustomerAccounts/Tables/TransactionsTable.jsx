import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";

import PaginationBar from "@/components/common/PaginationBar";
import StatusBadge from "@/components/common/StatusBadge";

const formatCurrency = (amount, currency = "INR") => {
  const numericAmount = parseFloat(amount) || 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 2,
  }).format(numericAmount);
};

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const TransactionsTable = ({
  transactions = [],
  totalCount = 0,
  page = 1,
  rowsPerPage = 10,
  loading = false,
  onPageChange,
  onRowsPerPageChange,
  onViewDetails,
  onViewStatement,
}) => {
  const safeTransactions = Array.isArray(transactions) ? transactions : [];

  return (
    <Box sx={{ borderTop: "1px solid #eaeaea" }}>
      <TableContainer>
        <Table>
          <TableHead sx={{ backgroundColor: "#fcfcfd" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>
                Account No.
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>
                Date
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>
                Description
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>
                Ref No.
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>
                Type
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>
                Amount
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>
                Balance After
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>
                Status
              </TableCell>
              {/* <TableCell align="center" sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>
                Actions
              </TableCell> */}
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
            ) : safeTransactions.length > 0 ? (
              safeTransactions.map((tx) => {
                const txId = tx.transactionId || tx.id;
                const accNumber = tx.accountNumber || tx.accountNo || "N/A";
                const isPositive = ["deposit", "credit"].includes(
                  tx.transactionType?.toLowerCase()
                );
                const rawAmount = parseFloat(tx.amount) || 0;
                const balance = parseFloat(tx.balanceAfter) || 0;

                return (
                  <TableRow
                    key={txId}
                    hover
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                  >
                    {/* Account Number Column */}
                    <TableCell sx={{ fontWeight: 500, fontSize: 13, fontFamily: "monospace" }}>
                      {accNumber}
                    </TableCell>

                    {/* Date Column */}
                    <TableCell sx={{ fontSize: 13, color: "text.secondary" }}>
                      {formatDate(tx.createdAt || tx.date)}
                    </TableCell>

                    {/* Description Column */}
                    <TableCell sx={{ fontWeight: 500, fontSize: 13 }}>
                      {tx.description || tx.desc || "N/A"}
                    </TableCell>

                    {/* Reference No Column */}
                    <TableCell sx={{ fontSize: 13, color: "text.secondary", fontFamily: "monospace" }}>
                      {tx.referenceNumber || tx.ref || "N/A"}
                    </TableCell>

                    {/* Type Badge Column */}
                    <TableCell>
                      <Chip
                        label={(tx.transactionType || tx.type || "N/A").toUpperCase()}
                        size="small"
                        sx={{
                          fontSize: 11,
                          fontWeight: 600,
                          backgroundColor: isPositive ? "#e8f5e9" : "#ffebee",
                          color: isPositive ? "#2e7d32" : "#c62828",
                        }}
                      />
                    </TableCell>

                    {/* Amount Column */}
                    <TableCell>
                      <Typography
                        variant="body2"
                        fontWeight={600}
                        fontSize={13}
                        sx={{ color: isPositive ? "#2e7d32" : "#c62828" }}
                      >
                        {isPositive
                          ? `+${formatCurrency(rawAmount)}`
                          : `-${formatCurrency(Math.abs(rawAmount))}`}
                      </Typography>
                    </TableCell>

                    {/* Balance After Column */}
                    <TableCell sx={{ fontSize: 13, fontWeight: 500 }}>
                      {formatCurrency(balance)}
                    </TableCell>

                    {/* Status Column */}
                    <TableCell>
                      <StatusBadge value={tx.status || "Completed"} />
                    </TableCell>

                    {/* Actions Column */}
                    {/* <TableCell align="center">
                      <Stack direction="row" spacing={1} sx={{ justifyContent: "center" }}>
                        <Tooltip title="View Details">
                          <IconButton
                            size="small"
                            onClick={() => onViewDetails?.(tx)}
                            sx={{
                              width: 34,
                              height: 34,
                              borderRadius: "8px",
                              border: "1px solid #E2E8F0",
                              backgroundColor: "#FFFFFF",
                              color: "#7C3AED",
                              transition: "all 0.2s ease-in-out",
                              "&:hover": {
                                backgroundColor: "#F3E8FF",
                                borderColor: "#C084FC",
                                transform: "translateY(-1px)",
                              },
                            }}
                          >
                            <VisibilityOutlinedIcon sx={{ fontSize: 18 }} />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Download Statement">
                          <IconButton
                            size="small"
                            onClick={() => onViewStatement?.(accNumber, tx)}
                            sx={{
                              width: 34,
                              height: 34,
                              borderRadius: "8px",
                              border: "1px solid #E2E8F0",
                              backgroundColor: "#FFFFFF",
                              color: "#2563EB",
                              transition: "all 0.2s ease-in-out",
                              "&:hover": {
                                backgroundColor: "#EFF6FF",
                                borderColor: "#93C5FD",
                                transform: "translateY(-1px)",
                              },
                            }}
                          >
                            <DescriptionOutlinedIcon sx={{ fontSize: 18 }} />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="More Actions">
                          <IconButton
                            size="small"
                            sx={{
                              width: 34,
                              height: 34,
                              borderRadius: "8px",
                              border: "1px solid #E2E8F0",
                              backgroundColor: "#FFFFFF",
                              color: "#475569",
                              transition: "all 0.2s ease-in-out",
                              "&:hover": {
                                backgroundColor: "#F8FAFC",
                                borderColor: "#CBD5E1",
                                transform: "translateY(-1px)",
                              },
                            }}
                          >
                            <MoreVertRoundedIcon sx={{ fontSize: 18 }} />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell> */}
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 3, color: "text.secondary" }}>
                  No transaction records found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <PaginationBar
        page={page}
        rowsPerPage={rowsPerPage}
        totalCount={totalCount}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
        rowsPerPageOptions={[5, 10, 25, 50]}
      />
    </Box>
  );
};

export default TransactionsTable;