import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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
  Avatar,
  Typography,
  Box,
  accordionClasses,
} from "@mui/material";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";

// Import your central pagination bar component here
import PaginationBar from "@/components/common/PaginationBar"; // Adjust import path if needed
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

const getAccountTypeStyle = (type = "") => {
  const normalized = type.toLowerCase();
  if (normalized.includes("loan")) return { color: "#ed6c02", bg: "#fff3e0" };
  if (normalized.includes("current")) return { color: "#0288d1", bg: "#e1f5fe" };
  if (normalized.includes("fixed")) return { color: "#9c27b0", bg: "#f3e5f5" };
  return { color: "#2e7d32", bg: "#e8f5e9" };
};

const AccountsTable = ({
  accounts = [],
  customer,
  onViewAccount,
  onViewStatement,
}) => {

  console.log("all acc",accounts)
  // 1. Local state for pagination controls
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const navigate = useNavigate();

  const safeAccounts = Array.isArray(accounts) ? accounts : [];
  const totalCount = safeAccounts.length;

  console.log("all very accounts",safeAccounts)

  // 2. Slice array data to render only active page rows
  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedAccounts = safeAccounts.slice(startIndex, endIndex);

  // 3. Handlers to pass down to PaginationBar
  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (newRowsPerPage) => {
    setRowsPerPage(newRowsPerPage);
    setPage(1); // Reset to page 1 whenever items per page changes
  };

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
    <Box sx={{ borderTop: "1px solid #eaeaea" }}>
      <TableContainer>
        <Table>
          <TableHead sx={{ backgroundColor: "#fcfcfd" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>Account Number</TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>Account Type</TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>Balance</TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>Opened On</TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>Branch</TableCell>
              <TableCell align="center" sx={{ fontWeight: 600, color: "#6c757d", fontSize: 12 }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedAccounts.length > 0 ? (
              paginatedAccounts.map((a) => {
                const rawBalance =
                  a?.SavingsAccount?.currentBalance ??
                  a?.LoanAccount?.remaining_balance ??
                  0;

                const accNumber = a?.accountNumber || "N/A";
                const accType = a?.accountType || "Savings Account";
                const branch = a?.branch || "Main Branch";
                const status = a?.status || "Active";
                const isLoan = accType.toLowerCase().includes("loan");
                const typeStyle = getAccountTypeStyle(accType);

                return (
                  <TableRow key={accNumber} hover sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                    <TableCell sx={{ fontWeight: 500, fontSize: 13, fontFamily: "monospace" }}>{accNumber}</TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Avatar sx={{ bgcolor: typeStyle.bg, color: typeStyle.color, width: 30, height: 30 }}>
                          <AccountBalanceWalletOutlinedIcon sx={{ fontSize: 16 }} />
                        </Avatar>
                        <Typography variant="body2" fontSize={13} fontWeight={500}>{accType}</Typography>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2" fontWeight={600} fontSize={13}>
                        {formatCurrency(rawBalance, a?.currency)}
                      </Typography>
                      {isLoan && (
                        <Typography variant="caption" color="text.secondary" display="block" fontSize={11}>
                          (Outstanding)
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <StatusBadge value={status} />
                    </TableCell>
                    <TableCell sx={{ fontSize: 13, color: "text.secondary" }}>{formatDate(a?.createdAt || a?.openedOn)}</TableCell>
                    <TableCell sx={{ fontSize: 13, color: "text.secondary", maxWidth: 150 }}>{branch}</TableCell>
                    <TableCell align="center">
                      <Stack direction="row" spacing={1} sx={{ justifyContent: "center" }}>
                        {/* View Details Icon */}
                        <Tooltip title="View Details">
                          <IconButton
                            size="small"
                            onClick={() => handleViewAccount(a, customer)}
                            sx={{
                              width: 34,
                              height: 34,
                              borderRadius: "8px",
                              border: "1px solid #E2E8F0",
                              backgroundColor: "#FFFFFF",
                              color: "#7C3AED", // Vivid Purple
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

                        {/* Statements Icon */}
                        <Tooltip title="Statements">
                          <IconButton
                            size="small"
                            onClick={() => onViewStatement?.(accNumber)}
                            sx={{
                              width: 34,
                              height: 34,
                              borderRadius: "8px",
                              border: "1px solid #E2E8F0",
                              backgroundColor: "#FFFFFF",
                              color: "#2563EB", // Bright Blue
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

                        {/* More Actions Icon */}
                        <Tooltip title="More Actions">
                          <IconButton
                            size="small"
                            sx={{
                              width: 34,
                              height: 34,
                              borderRadius: "8px",
                              border: "1px solid #E2E8F0",
                              backgroundColor: "#FFFFFF",
                              color: "#475569", // Dark Slate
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
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 3, color: "text.secondary" }}>
                  No account records found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* 4. Plug in your custom PaginationBar component */}
      <PaginationBar
        page={page}
        rowsPerPage={rowsPerPage}
        totalCount={totalCount}
        onPageChange={handlePageChange}
        onRowsPerPageChange={handleRowsPerPageChange}
        rowsPerPageOptions={[5, 10, 25, 50]}
      />
    </Box>
  );
};

export default AccountsTable;