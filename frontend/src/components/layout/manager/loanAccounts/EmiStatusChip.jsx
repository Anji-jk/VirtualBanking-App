import React from 'react';
import { Chip } from '@mui/material';
import { alpha } from '@mui/material/styles';

const EMI_STATUS_MAP = {
  pending: { color: 'warning', label: 'Pending' },
  paid: { color: 'success', label: 'Paid' },
  overdue: { color: 'error', label: 'Overdue' },
};

const EmiStatusChip = ({ status = '' }) => {
  const normalizedKey = status.toString().toLowerCase();
  const config = EMI_STATUS_MAP[normalizedKey] || { color: 'default', label: status };

  return (
    <Chip
      label={config.label}
      size="small"
      sx={{
        fontWeight: 600,
        fontSize: '0.75rem',
        borderRadius: '5px',
        ...(config.color && config.color !== 'default' && {
          bgcolor: (theme) => alpha(theme.palette[config.color].main, 0.15),
          color: (theme) => theme.palette[config.color].dark,
        }),
        ...(config.color === 'default' && {
          bgcolor: '#F3F4F6',
          color: '#4B5563',
        }),
      }}
    />
  );
};

export default EmiStatusChip;