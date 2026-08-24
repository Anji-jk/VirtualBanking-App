import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Box,
  Typography,
} from '@mui/material';
import AcUnitOutlinedIcon from '@mui/icons-material/AcUnitOutlined';
import LockOpenOutlinedIcon from '@mui/icons-material/LockOpenOutlined';

const ConfirmFreezeModal = ({
  open,
  onClose,
  onConfirm,
  customerName,
  isFrozen = false,
  isLoading = false,
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: '12px',
            padding: 1,
          },
        },
      }}
    >
      <DialogTitle
        component="div"
        sx={{ display: 'flex', alignItems: 'center', gap: 1.5, pb: 1 }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            backgroundColor: isFrozen ? '#DCFCE7' : '#EFF6FF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isFrozen ? '#15803D' : '#2563EB',
          }}
        >
          {isFrozen ? <LockOpenOutlinedIcon /> : <AcUnitOutlinedIcon />}
        </Box>
        <Typography component="span" variant="h6" fontWeight={600}>
          {isFrozen ? 'Unfreeze Customer?' : 'Freeze Customer?'}
        </Typography>
      </DialogTitle>

      <DialogContent>
        <DialogContentText sx={{ color: '#475569', fontSize: '0.95rem' }}>
          {isFrozen ? (
            <>
              Are you sure you want to unfreeze{' '}
              <strong>{customerName || 'this customer'}</strong>? This will restore
              full access to their account activities.
            </>
          ) : (
            <>
              Are you sure you want to freeze{' '}
              <strong>{customerName || 'this customer'}</strong>? This action will restrict
              their account activities until unfrozen.
            </>
          )}
        </DialogContentText>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          disabled={isLoading}
          sx={{
            borderRadius: '6px',
            textTransform: 'none',
            color: '#475569',
            borderColor: '#CBD5E1',
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color={isFrozen ? 'success' : 'error'}
          disabled={isLoading}
          sx={{
            borderRadius: '6px',
            textTransform: 'none',
            fontWeight: 600,
            boxShadow: 'none',
          }}
        >
          {isLoading
            ? 'Processing...'
            : isFrozen
            ? 'Yes, Unfreeze'
            : 'Yes, Freeze'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmFreezeModal;