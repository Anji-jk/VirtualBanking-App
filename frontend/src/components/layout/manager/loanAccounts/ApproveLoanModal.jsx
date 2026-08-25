import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  Typography,
  Box,
} from '@mui/material';
import LoadingScreen from '@/components/common/LoadingScreen';
import StatusBadge from '@/components/common/StatusBadge';

const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
  }).format(parseFloat(amount) || 0);
};

const ApproveLoanModal = ({ open, onClose, request, onApprove, onReject, isLoading }) => {
  const [rejectionReason, setRejectionReason] = useState('');
  const [mode, setMode] = useState(null); // 'approve' | 'reject'

  const handleApprove = async () => {
    try {
      await onApprove();
      setMode(null);
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  const handleReject = async () => {
    try {
      await onReject(rejectionReason);
      setRejectionReason('');
      setMode(null);
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  if (!request) return null;

  return (
    <Dialog open={open} onClose={isLoading ? undefined : onClose} maxWidth="sm" fullWidth>
      {isLoading && <LoadingScreen />}

      <DialogTitle fontWeight={700}>Review Loan Request</DialogTitle>

      <DialogContent dividers>
        <Stack spacing={2}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">Request Number</Typography>
            <Typography variant="body2" fontWeight={600} fontFamily="monospace">
              #{request.requestId}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">Loan Type</Typography>
            <Typography variant="body2" fontWeight={600}>
              {request.LoanType?.typeName || 'N/A'}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">Requested Amount</Typography>
            <Typography variant="body2" fontWeight={600}>
              {formatCurrency(request.requestedAmount)}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">Tenure</Typography>
            <Typography variant="body2" fontWeight={600}>
              {request.tenureMonths} Months
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">Calculated EMI</Typography>
            <Typography variant="body2" fontWeight={600} color="primary">
              {formatCurrency(request.calculatedEmi)}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">Status</Typography>
            <StatusBadge value={request.status} />
          </Box>

          {request.purpose && (
            <Box>
              <Typography variant="body2" color="text.secondary">Purpose</Typography>
              <Typography variant="body2" fontWeight={500} sx={{ mt: 0.5 }}>
                {request.purpose}
              </Typography>
            </Box>
          )}

          {mode === 'reject' && (
            <TextField
              label="Rejection Reason"
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              fullWidth
              size="small"
              multiline
              rows={2}
              required
              placeholder="Enter reason for rejection..."
              sx={{ mt: 1 }}
            />
          )}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} color="inherit" disabled={isLoading}>
          Cancel
        </Button>

        {mode === 'reject' ? (
          <>
            <Button onClick={() => setMode(null)} color="inherit" disabled={isLoading}>
              Back
            </Button>
            <Button
              variant="contained"
              color="error"
              disabled={isLoading || !rejectionReason.trim()}
              onClick={handleReject}
              sx={{ textTransform: 'none', fontWeight: 600 }}
            >
              Confirm Reject
            </Button>
          </>
        ) : mode === 'approve' ? (
          <>
            <Button onClick={() => setMode(null)} color="inherit" disabled={isLoading}>
              Back
            </Button>
            <Button
              variant="contained"
              color="success"
              disabled={isLoading}
              onClick={handleApprove}
              sx={{ textTransform: 'none', fontWeight: 600 }}
            >
              Confirm Approve
            </Button>
          </>
        ) : (
          <>
            <Button
              variant="outlined"
              color="error"
              disabled={isLoading || request.status !== 'pending'}
              onClick={() => setMode('reject')}
              sx={{ textTransform: 'none', fontWeight: 600 }}
            >
              Reject
            </Button>
            <Button
              variant="contained"
              disabled={isLoading || request.status !== 'pending'}
              onClick={() => setMode('approve')}
              sx={{
                bgcolor: '#059669',
                '&:hover': { bgcolor: '#047857' },
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              Approve
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default ApproveLoanModal;