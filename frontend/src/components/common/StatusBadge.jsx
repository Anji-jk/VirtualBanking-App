import React from 'react';
import { Chip } from '@mui/material';
import { alpha } from '@mui/material/styles';

const BADGE_MAP = {
  pending: { color: 'warning', label: 'Pending' },
  approved: { color: 'success', label: 'Approved' },
  completed: { color: 'success', label: 'Completed' },
  active: { color: 'success', label: 'Active' },
  rejected: { color: 'error', label: 'Rejected' },
  suspended: { color: 'error', label: 'Suspended' },
  closed: { color: 'error', label: 'Closed' },
  overdue: { color: 'error', label: 'Overdue' },

  'savings account': {
    label: 'Savings Account',
    sx: {
      color: '#7C3AED',
      bgcolor: '#F5F3FF',
      border: '1px solid #DDD6FE',
    },
  },
  'loan account': {
    label: 'Loan Account',
    sx: {
      color: '#2563EB',
      bgcolor: '#EFF6FF',
      border: '1px solid #BFDBFE',
    },
  },
};

const StatusBadge = ({ value = '' }) => {
  const normalizedKey = value.toString().toLowerCase();
  const config = BADGE_MAP[normalizedKey] || {};

  return (
    <Chip
      label={config.label || value}
      size="small"
      sx={{
        fontWeight: 600,
        fontSize: '0.75rem',
        borderRadius: '5px',

        // Dynamic light background & deep text color calculation
        ...(config.color && config.color !== 'default' && {
          bgcolor: (theme) => alpha(theme.palette[config.color].main, 0.15),
          color: (theme) => theme.palette[config.color].dark,
        }),

        // Default status (Grey) fallback
        ...(config.color === 'default' && {
          bgcolor: '#F3F4F6',
          color: '#4B5563',
        }),

        // Explicit account-type style overrides
        ...config.sx,
      }}
    />
  );
};

export default StatusBadge;