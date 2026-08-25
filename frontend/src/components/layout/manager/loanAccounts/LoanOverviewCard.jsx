import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Divider,
  Stack,
} from '@mui/material';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import StatusBadge from '@/components/common/StatusBadge';

const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
  }).format(parseFloat(amount) || 0);
};

const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const InfoItem = ({ label, value, highlight = false }) => (
  <Box>
    <Typography variant="caption" color="text.secondary" fontWeight={500}>
      {label}
    </Typography>
    <Typography
      variant="body1"
      fontWeight={highlight ? 700 : 600}
      color={highlight ? 'primary' : 'text.primary'}
      sx={{ mt: 0.3 }}
    >
      {value}
    </Typography>
  </Box>
);

const LoanOverviewCard = ({ loanAccount }) => {
  if (!loanAccount) return null;

  const {
    accountNumber,
    status,
    totalLoanAmount,
    remainingBalance,
    interestRate,
    tenureMonths,
    emiAmount,
    disbursedAt,
    LoanRequest,
  } = loanAccount;

  const totalPaid = parseFloat(totalLoanAmount || 0) - parseFloat(remainingBalance || 0);

  return (
    <Card sx={{ borderRadius: 3, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
      <CardContent sx={{ p: 3 }}>
        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2.5 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              bgcolor: '#F3E8FF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AccountBalanceIcon sx={{ color: '#7C3AED', fontSize: 22 }} />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Loan Account
            </Typography>
            <Typography variant="caption" color="text.secondary" fontFamily="monospace">
              {accountNumber}
            </Typography>
          </Box>
          <Box sx={{ ml: 'auto' }}>
            <StatusBadge value={status} />
          </Box>
        </Stack>

        <Divider sx={{ mb: 2.5 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <InfoItem label="Total Outstanding" value={formatCurrency(remainingBalance)} highlight />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <InfoItem label="Total Paid" value={formatCurrency(totalPaid)} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <InfoItem label="Monthly EMI" value={formatCurrency(emiAmount)} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <InfoItem label="Interest Rate" value={`${interestRate}% p.a.`} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <InfoItem label="Tenure" value={`${tenureMonths} Months`} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <InfoItem label="Loan Amount" value={formatCurrency(totalLoanAmount)} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <InfoItem label="Disbursed On" value={formatDate(disbursedAt)} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <InfoItem
              label="Loan Type"
              value={LoanRequest?.LoanType?.typeName || 'N/A'}
            />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default LoanOverviewCard;