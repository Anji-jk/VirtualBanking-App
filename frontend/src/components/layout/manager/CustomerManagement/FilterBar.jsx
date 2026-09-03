import {
  Box,
  Stack,
  TextField,
  MenuItem,
  InputAdornment,
  Button,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import {
  SearchOutlined,
  CalendarTodayOutlined,
  RefreshOutlined,
  FileDownloadOutlined,
} from "@mui/icons-material";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

const statusOptions = [
  { value: "All", label: "All Statuses" },
  { value: "Active", label: "Active" },
  { value: "Suspended", label: "Suspended" },
  { value: "Pending", label: "Pending" },
];

const DATE_FILTER_OPTIONS = [
  { label: "All Time", value: "All" },
  { label: "Today", value: "Today" },
  { label: "Yesterday", value: "Yesterday" },
  { label: "This Week", value: "ThisWeek" },
  { label: "This Month", value: "ThisMonth" },
  { label: "Custom Range", value: "Custom" },
];

const StyledTextField = styled(TextField)({
  "& .MuiOutlinedInput-root": {
    borderRadius: 14,
    backgroundColor: "#F6F3FF",
    "& fieldset": {
      borderColor: "transparent",
    },
    "&:hover fieldset": {
      borderColor: "rgba(91,33,182,.25)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#5B21B6",
    },
  },
});

const ResetButton = styled(Button)({
  borderRadius: 12,
  padding: "10px 20px",
  borderColor: "rgba(91,33,182,.2)",
  color: "#1B123A",
  backgroundColor: "#FFFFFF",
  "&:hover": {
    borderColor: "rgba(91,33,182,.4)",
    backgroundColor: "#F6F3FF",
  },
});

const ExportButton = styled(Button)({
  borderRadius: 12,
  padding: "10px 22px",
  backgroundColor: "#5B21B6",
  "&:hover": {
    backgroundColor: "#4C1D95",
  },
});

const FilterBar = ({
  search,
  onSearchChange,
  status,
  onStatusChange,
  dateRange,
  onDateRangeChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  onReset,
  onExport,
}) => {
  return (
    <MotionBox
      data-testid="filter-bar"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
      sx={{
        width: "100%",
        backgroundColor: "#FFFFFF",
        borderRadius: 0.4,
        p: 3,
        mb: 2,
        boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.05)",
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{
          alignItems: "center",
          justifyContent: "space-between"
        }}

      >
        {/* Search Input Box */}
        <Box sx={{ flex: 2, width: "100%" }}>
          <StyledTextField
            fullWidth
            placeholder="Search by Customer ID, Name, Email..."
            value={search || ""}
            onChange={(e) => onSearchChange(e.target.value)}
            data-testid="filter-search-input"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchOutlined sx={{ color: "#6B6392" }} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>

        {/* Status Select Box */}
        <Box sx={{ flex: 1, minWidth: 160, width: "100%" }}>
          <StyledTextField
            select
            fullWidth
            value={status || "All"}
            label="Status"
            onChange={(e) => onStatusChange(e.target.value)}
            data-testid="filter-status-select"
          >
            {statusOptions.map((item) => (
              <MenuItem key={item.value} value={item.value}>
                {item.label}
              </MenuItem>
            ))}
          </StyledTextField>
        </Box>

        {/* Date Range Select Box */}
        <Box sx={{ flex: 1, minWidth: 180, width: "100%" }}>
          <StyledTextField
            select
            fullWidth
            label="Registration Date"
            value={dateRange || "All"}
            onChange={(e) => onDateRangeChange(e.target.value)}
            data-testid="filter-date-input"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarTodayOutlined
                      sx={{ color: "#6B6392", fontSize: 18 }}
                    />
                  </InputAdornment>
                ),
              },
            }}
          >
            {DATE_FILTER_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </StyledTextField>
        </Box>

        {/* Custom Start & End Date Selectors (Visible when 'Custom' is selected) */}
        {dateRange === "Custom" && (
          <Stack direction="row" spacing={1.5} sx={{ width: "100%" }}>
            <StyledTextField
              type="date"
              label="Start Date"
              fullWidth
              value={startDate || ""}
              onChange={(e) => onStartDateChange(e.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <StyledTextField
              type="date"
              label="End Date"
              fullWidth
              value={endDate || ""}
              onChange={(e) => onEndDateChange(e.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Stack>
        )}

        {/* Action Buttons Stack */}
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ width: { xs: "100%", md: "auto" }, alignItems: 'center' }}
        >
          <ResetButton
            variant="outlined"
            startIcon={<RefreshOutlined />}
            onClick={onReset}
            fullWidth
          >
            Reset
          </ResetButton>

          <ExportButton
            variant="contained"
            startIcon={<FileDownloadOutlined />}
            onClick={onExport}
            fullWidth
          >
            Export
          </ExportButton>
        </Stack>
      </Stack>
    </MotionBox>
  );
};

export default FilterBar;