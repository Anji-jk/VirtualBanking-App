import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Stack,
  Button,
  CircularProgress,
  Typography,
  Alert,
} from "@mui/material";

const ExportStatementModal = ({ open, onClose, accountId }) => {
  const [exportDuration, setExportDuration] = useState("ThisMonth");
  const [exportCustomStart, setExportCustomStart] = useState("");
  const [exportCustomEnd, setExportCustomEnd] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDownloadStatement = async () => {
    setError("");
    setLoading(true);

    // Build Payload
    const payload = {
      accountId: accountId || null,
      duration: exportDuration,
      ...(exportDuration === "Custom" && {
        startDate: exportCustomStart,
        endDate: exportCustomEnd,
      }),
    };

    try {
      // Replace URL with your actual backend endpoint
      const response = await fetch("/api/v1/accounts/export-statement", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Include Authorization header if required:
          // "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to generate statement. Please try again.");
      }

      // Convert backend stream response to a downloadable Blob
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.setAttribute(
        "download",
        `Account_Statement_${exportDuration}_${Date.now()}.pdf`
      );
      document.body.appendChild(link);
      link.click();

      // Clean up DOM and URL object
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);

      handleCloseModal();
    } catch (err) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setError("");
    setExportDuration("ThisMonth");
    setExportCustomStart("");
    setExportCustomEnd("");
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleCloseModal} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: 600 }}>
        Export Transaction Statement
      </DialogTitle>
      
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          {error && <Alert severity="error">{error}</Alert>}

          <FormControl fullWidth size="small">
            <InputLabel id="duration-label">Select Duration</InputLabel>
            <Select
              labelId="duration-label"
              value={exportDuration}
              label="Select Duration"
              onChange={(e) => setExportDuration(e.target.value)}
              disabled={loading}
            >
              <MenuItem value="ThisMonth">This Month</MenuItem>
              <MenuItem value="LastMonth">Last Month</MenuItem>
              <MenuItem value="Last6Months">Last 6 Months</MenuItem>
              <MenuItem value="CurrentYear">Current Year</MenuItem>
              <MenuItem value="Custom">Custom Range</MenuItem>
            </Select>
          </FormControl>

          {exportDuration === "Custom" && (
            <Stack spacing={1.5}>
              <TextField
                type="date"
                size="small"
                label="From Date"
                value={exportCustomStart}
                onChange={(e) => setExportCustomStart(e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
                disabled={loading}
              />
              <TextField
                type="date"
                size="small"
                label="To Date"
                value={exportCustomEnd}
                onChange={(e) => setExportCustomEnd(e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
                disabled={loading}
              />
            </Stack>
          )}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={handleCloseModal}
          disabled={loading}
          sx={{ textTransform: "none", color: "#64748B" }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleDownloadStatement}
          disabled={
            loading ||
            (exportDuration === "Custom" &&
              (!exportCustomStart || !exportCustomEnd))
          }
          sx={{ textTransform: "none", fontWeight: 600, minWidth: 120 }}
        >
          {loading ? (
            <Stack direction="row" spacing={1} alignItems="center">
              <CircularProgress size={16} color="inherit" />
              <Typography variant="caption" color="inherit">
                Exporting...
              </Typography>
            </Stack>
          ) : (
            "Download PDF"
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ExportStatementModal;