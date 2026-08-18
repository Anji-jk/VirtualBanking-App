import React from 'react'
import { Chip } from '@mui/material'

// Maps our domain statuses (Pending/Approved/Rejected/Active/Closed/Overdue)
// to consistent colors app-wide — MUI's Chip has no concept of these on its own.
const BADGE_MAP = {
    Pending: { color: 'warning', label: 'Pending' },
    Approved: { color: 'success', label: 'Approved' },
    Active: { color: 'success', label: 'Active' },
    Rejected: { color: 'error', label: 'Rejected' },
    Closed: { color: 'default', label: 'Closed' },
    Overdue: { color: 'error', label: 'Overdue' },

    "Savings Account": {
        sx: {
            color: "#7C3AED",
            bgcolor: "#F5F3FF",
            border: "1px solid #DDD6FE",
        },
    },
    "Loan Account": {
        sx: {
            color: "#2563EB",
            bgcolor: "#EFF6FF",
            border: "1px solid #BFDBFE",
        },
    },

};

const StatusBadge  = ({ value }) => {
    const config = BADGE_MAP[value] || {};

    return (
        <Chip
            label={config.label || value}
            color={config.color}
            size="small"
            variant={config.color ? "filled" : "outlined"}
            sx={{
                fontWeight: 600,
                fontSize: "0.75rem",
                borderRadius: 0.3,
                ...config.sx,
            }}
        />
    );
};

export default StatusBadge