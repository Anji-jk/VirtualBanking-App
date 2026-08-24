import React, { useState } from "react";
import {
    Box,
    Stack,
    Button,
    TextField,
    InputAdornment,
    Popover,
    MenuItem,
    MenuList,
    Select,
    FormControl,
    InputLabel,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import styles from "./AccountTransactionTable.module.css";

const TransactionFilterBar = ({
    searchTerm,
    onSearchChange,
    dateFilter,
    customStartDate,
    customEndDate,
    onDateFilterChange,
    onCustomStartChange,
    onCustomEndChange,
    transactionType,
    onTransactionTypeChange,
    status,
    onStatusChange,
    onExportClick,
}) => {
    const [popoverAnchor, setPopoverAnchor] = useState(null);

    const handleOpenDateFilter = (event) => setPopoverAnchor(event.currentTarget);
    const handleCloseDateFilter = () => setPopoverAnchor(null);

    const getDateBtnLabel = () => {
        if (dateFilter === "All") return "All Dates";
        if (dateFilter === "Custom" && (customStartDate || customEndDate)) {
            return `${customStartDate || "Start"} - ${customEndDate || "End"}`;
        }
        return dateFilter.replace(/([A-Z])/g, " $1").trim();
    };

    // Shared styling to make each filter item flex-grow equally
    const flexItemStyle = {
        flex: "1 1 0px",
    };

    return (
        <Box className={styles.tableToolbar} sx={{ width: "100%", mb: 2 }}>
            <Stack
                direction="row"
                spacing={2}
                alignItems="center"
                useFlexGap
                sx={{ width: "100%", justifyContent: "space-between" }}
            >
                {/* Search Input */}
                <TextField
                    placeholder="Search ref or description..."
                    size="small"
                    value={searchTerm}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    className={styles.searchInput}
                    sx={flexItemStyle}
                    InputProps={{
                        endAdornment: (
                            <InputAdornment position="end">
                                <SearchIcon fontSize="small" sx={{ color: "#94A3B8" }} />
                            </InputAdornment>
                        ),
                    }}
                />

                {/* Date Filter Button */}
                <Button
                    variant="outlined"
                    startIcon={<CalendarMonthIcon fontSize="small" className={styles.dateIcon} />}
                    endIcon={<KeyboardArrowDownIcon fontSize="small" className={styles.dateIcon} />}
                    onClick={handleOpenDateFilter}
                    className={styles.dateBtn}
                    sx={{ ...flexItemStyle, height: "40px", textTransform: "none" }}
                >
                    {getDateBtnLabel()}
                </Button>

                {/* Transaction Type Filter */}
                <FormControl size="small" sx={flexItemStyle}>
                    <InputLabel id="type-select-label">Type</InputLabel>
                    <Select
                        labelId="type-select-label"
                        value={transactionType}
                        label="Type"
                        onChange={(e) => onTransactionTypeChange?.(e.target.value)}
                    >
                        <MenuItem value="All">All Types</MenuItem>
                        <MenuItem value="deposit">Deposit</MenuItem>
                        <MenuItem value="withdrawal">Withdrawal</MenuItem>
                        <MenuItem value="debit">Debit</MenuItem>
                        <MenuItem value="credit">Credit</MenuItem>
                    </Select>
                </FormControl>

                {/* Status Filter */}
                <FormControl size="small" sx={flexItemStyle}>
                    <InputLabel id="status-select-label">Status</InputLabel>
                    <Select
                        labelId="status-select-label"
                        value={status}
                        label="Status"
                        onChange={(e) => onStatusChange?.(e.target.value)}
                    >
                        <MenuItem value="All">All Statuses</MenuItem>
                        <MenuItem value="completed">Completed</MenuItem>
                        <MenuItem value="failed">Failed</MenuItem>
                    </Select>
                </FormControl>

            </Stack>

            {/* Date Filter Popover */}
            <Popover
                open={Boolean(popoverAnchor)}
                anchorEl={popoverAnchor}
                onClose={handleCloseDateFilter}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                transformOrigin={{ vertical: "top", horizontal: "left" }}
                PaperProps={{ sx: { width: 220, borderRadius: "8px", mt: 1 } }}
            >
                <MenuList disablePadding sx={{ p: 1 }}>
                    {["ThisMonth", "Today", "Yesterday", "ThisWeek", "All"].map((type) => (
                        <MenuItem
                            key={type}
                            selected={dateFilter === type}
                            onClick={() => {
                                onDateFilterChange?.(type);
                                handleCloseDateFilter();
                            }}
                            sx={{ fontSize: "0.875rem", borderRadius: "4px" }}
                        >
                            {type === "All" ? "All Dates" : type.replace(/([A-Z])/g, " $1").trim()}
                        </MenuItem>
                    ))}

                    <MenuItem
                        selected={dateFilter === "Custom"}
                        onClick={() => onDateFilterChange?.("Custom")}
                        sx={{ fontSize: "0.875rem", borderRadius: "4px" }}
                    >
                        Custom Range
                    </MenuItem>

                    {dateFilter === "Custom" && (
                        <Stack spacing={1} sx={{ mt: 1, p: 1, borderTop: "1px solid #E2E8F0" }}>
                            <TextField
                                type="date"
                                size="small"
                                label="Start Date"
                                value={customStartDate}
                                onChange={(e) => onCustomStartChange?.(e.target.value)}
                                InputLabelProps={{ shrink: true }}
                            />
                            <TextField
                                type="date"
                                size="small"
                                label="End Date"
                                value={customEndDate}
                                onChange={(e) => onCustomEndChange?.(e.target.value)}
                                InputLabelProps={{ shrink: true }}
                            />
                            <Button
                                variant="contained"
                                size="small"
                                onClick={() => {
                                    onDateFilterChange?.("Custom", customStartDate, customEndDate);
                                    handleCloseDateFilter();
                                }}
                                sx={{ textTransform: "none", mt: 0.5, backgroundColor: "#7C3AED" }}
                            >
                                Apply Filter
                            </Button>
                        </Stack>
                    )}
                </MenuList>
            </Popover>
        </Box>
    );
};

export default TransactionFilterBar;