import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  InputAdornment,
  Stack,
  Button,
  Popover,
  MenuList,
  MenuItem,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import AccountsTable from "./Tables/AccountsTable";
import TransactionsTable from "./Tables/TransactionsTable";

const TAB_CONFIG = {
  1: { title: "Accounts Overview", searchKeys: ["accountNumber", "accountType", "branch"] },
  2: { title: "Loans Overview", searchKeys: ["loanId", "accountNumber"] },
  3: { title: "Transactions Overview", searchKeys: ["transactionId", "referenceNumber", "type"] },
};

const CustomerTabContent = ({ activeTab = 1, profileData, transactionsState }) => {
  const [localSearchTerm, setLocalSearchTerm] = useState("");
  const [popoverAnchor, setPopoverAnchor] = useState(null);

  const currentTabInfo = TAB_CONFIG[activeTab] || { title: "Overview", searchKeys: [] };

  // Date Popover handlers
  const handleOpenDateFilter = (event) => setPopoverAnchor(event.currentTarget);
  const handleCloseDateFilter = () => setPopoverAnchor(null);

  // Dynamic Date Button Label generator
  const getDateBtnLabel = () => {
    const dateFilter = transactionsState?.dateFilter || "All";
    const customStartDate = transactionsState?.customStartDate;
    const customEndDate = transactionsState?.customEndDate;

    if (dateFilter === "All") return "All Dates";
    if (dateFilter === "Custom" && (customStartDate || customEndDate)) {
      return `${customStartDate || "Start"} - ${customEndDate || "End"}`;
    }
    return dateFilter.replace(/([A-Z])/g, " $1").trim();
  };

  // Helper function to filter client-side arrays (Tab 1)
  const getFilteredData = (dataArray, searchKeys) => {
    if (!Array.isArray(dataArray)) return [];
    if (!localSearchTerm.trim()) return dataArray;

    const query = localSearchTerm.toLowerCase();
    return dataArray.filter((item) =>
      searchKeys.some((key) => {
        const val = item?.[key];
        return val && String(val).toLowerCase().includes(query);
      })
    );
  };

  // Render content based on active tab
  const renderActiveTable = () => {
    switch (Number(activeTab)) {
      case 1: {
        const filteredAccounts = getFilteredData(
          profileData?.accounts,
          currentTabInfo.searchKeys
        );

        return <AccountsTable accounts={filteredAccounts} customer={profileData?.customer} />;
      }
      case 2: {
        return (
          <Box sx={{ p: 4, textAlign: "center", color: "text.secondary" }}>
            <Typography variant="body2">Loans Table Component</Typography>
          </Box>
        );
      }
      case 3: {
        return (
          <TransactionsTable
            transactions={transactionsState?.transactions || []}
            totalCount={transactionsState?.totalCount || 0}
            page={transactionsState?.page}
            rowsPerPage={transactionsState?.rowsPerPage}
            onPageChange={(newPage) => transactionsState?.setPage(newPage)}
            onRowsPerPageChange={(newRows) => transactionsState?.setRowsPerPage(newRows)}
          />
        );
      }
      default:
        return null;
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 0.5,
        border: "1px solid #eaeaea",
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
      }}
    >
      {/* Header Bar */}
      <Box
        sx={{
          p: 2.5,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography variant="h6" fontWeight={700} sx={{ color: "#1E1B4B", fontSize: 18 }}>
          {currentTabInfo.title}
        </Typography>

        <Stack direction="row" spacing={1.5} alignItems="center">
          {/* Date Filter Button - Only rendered for Transactions tab */}
          {Number(activeTab) === 3 && (
            <Button
              variant="outlined"
              size="small"
              startIcon={<CalendarMonthIcon fontSize="small" sx={{ color: "#64748B" }} />}
              endIcon={<KeyboardArrowDownIcon fontSize="small" sx={{ color: "#64748B" }} />}
              onClick={handleOpenDateFilter}
              sx={{
                height: "37px",
                textTransform: "none",
                fontSize: 13,
                fontWeight: 500,
                color: "#334155",
                borderColor: "#E2E8F0",
                backgroundColor: "#FAFBFD",
                borderRadius: 2,
                px: 2,
                "&:hover": {
                  borderColor: "#CBD5E1",
                  backgroundColor: "#F1F5F9",
                },
              }}
            >
              {getDateBtnLabel()}
            </Button>
          )}

          {/* Search Field */}
          <TextField
            placeholder={`Search ${currentTabInfo.title.toLowerCase()}...`}
            size="small"
            value={
              Number(activeTab) === 3
                ? transactionsState?.searchTerm || ""
                : localSearchTerm
            }
            onChange={(e) => {
              const val = e.target.value;
              if (Number(activeTab) === 3) {
                transactionsState?.handleSearchChange(val);
              } else {
                setLocalSearchTerm(val);
              }
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <SearchRoundedIcon sx={{ color: "#94A3B8", fontSize: 20 }} />
                </InputAdornment>
              ),
            }}
            sx={{
              width: 250,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#FAFBFD",
                fontSize: 13,
                "& fieldset": { borderColor: "#E2E8F0" },
                "&:hover fieldset": { borderColor: "#CBD5E1" },
                "&.Mui-focused fieldset": { borderColor: "#6366F1" },
              },
            }}
          />
        </Stack>
      </Box>

      {/* Date Filter Popover */}
      {Number(activeTab) === 3 && (
        <Popover
          open={Boolean(popoverAnchor)}
          anchorEl={popoverAnchor}
          onClose={handleCloseDateFilter}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          PaperProps={{ sx: { width: 220, borderRadius: "8px", mt: 1, p: 0.5 } }}
        >
          <MenuList disablePadding>
            {["ThisMonth", "Today", "Yesterday", "ThisWeek", "All"].map((type) => (
              <MenuItem
                key={type}
                selected={transactionsState?.dateFilter === type}
                onClick={() => {
                  transactionsState?.handleDateFilterChange?.(type);
                  handleCloseDateFilter();
                }}
                sx={{ fontSize: "0.875rem", borderRadius: "4px" }}
              >
                {type === "All" ? "All Dates" : type.replace(/([A-Z])/g, " $1").trim()}
              </MenuItem>
            ))}

            <MenuItem
              selected={transactionsState?.dateFilter === "Custom"}
              onClick={() => transactionsState?.handleDateFilterChange?.("Custom")}
              sx={{ fontSize: "0.875rem", borderRadius: "4px" }}
            >
              Custom Range
            </MenuItem>

            {transactionsState?.dateFilter === "Custom" && (
              <Stack spacing={1} sx={{ mt: 1, p: 1, borderTop: "1px solid #E2E8F0" }}>
                <TextField
                  type="date"
                  size="small"
                  label="Start Date"
                  value={transactionsState?.customStartDate || ""}
                  onChange={(e) => transactionsState?.setCustomStartDate?.(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
                <TextField
                  type="date"
                  size="small"
                  label="End Date"
                  value={transactionsState?.customEndDate || ""}
                  onChange={(e) => transactionsState?.setCustomEndDate?.(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => {
                    transactionsState?.handleDateFilterChange?.(
                      "Custom",
                      transactionsState?.customStartDate,
                      transactionsState?.customEndDate
                    );
                    handleCloseDateFilter();
                  }}
                  sx={{ textTransform: "none", mt: 0.5, backgroundColor: "#6366F1" }}
                >
                  Apply Filter
                </Button>
              </Stack>
            )}
          </MenuList>
        </Popover>
      )}

      {/* Embedded Table Section */}
      {renderActiveTable()}
    </Paper>
  );
};

export default CustomerTabContent;