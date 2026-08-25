import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Stack,
  InputAdornment,
  IconButton,
  Typography,
  Box,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import RequestQuoteIcon from '@mui/icons-material/RequestQuote';
import LoadingScreen from '@/components/common/LoadingScreen';
import { useLoanTypes } from '@/hooks/admin/useLoanTypes';
import styles from './CreateLoanRequestModal.module.css';

const CreateLoanRequestModal = ({
  open,
  onClose,
  onSubmit,
  isLoading,
  customerAccounts = [],
}) => {
  const [formData, setFormData] = useState({
    loanTypeId: '',
    requestedAmount: '',
    tenureMonths: '',
    purpose: '',
    linkedSavingsAccountNumber: '',
    remarks: '',
  });

  const [errors, setErrors] = useState({});
  const { loanTypes, isLoading: typesLoading } = useLoanTypes();

  const selectedType = loanTypes.find((t) => t.loanTypeId === Number(formData.loanTypeId));

  const savingsAccounts = customerAccounts.filter(
    (a) => a.accountType?.toLowerCase() === 'savings' && a.status === 'active'
  );

  useEffect(() => {
    if (open) {
      setFormData({
        loanTypeId: '',
        requestedAmount: '',
        tenureMonths: '',
        purpose: '',
        linkedSavingsAccountNumber: '',
        remarks: '',
      });
      setErrors({});
    }
  }, [open]);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleModalClose = () => {
    if (isLoading) return;
    setFormData({
      loanTypeId: '',
      requestedAmount: '',
      tenureMonths: '',
      purpose: '',
      linkedSavingsAccountNumber: '',
    });
    setErrors({});
    onClose();
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.loanTypeId) {
      newErrors.loanTypeId = 'Please select a loan type.';
    }

    if (!formData.requestedAmount || Number(formData.requestedAmount) <= 0) {
      newErrors.requestedAmount = 'Please enter a valid amount greater than 0.';
    }

    if (!formData.tenureMonths || Number(formData.tenureMonths) <= 0) {
      newErrors.tenureMonths = 'Please enter a valid tenure in months.';
    }

    if (!formData.linkedSavingsAccountNumber) {
      newErrors.linkedSavingsAccountNumber = 'Please select a linked savings account.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const payload = {
      loanTypeId: Number(formData.loanTypeId),
      requestedAmount: parseFloat(formData.requestedAmount),
      tenureMonths: Number(formData.tenureMonths),
      purpose: formData.purpose,
      linkedSavingsAccountNumber: formData.linkedSavingsAccountNumber,
    };

    try {
      await onSubmit(payload);
      handleModalClose();
    } catch (error) {
      console.error('Failed to create loan request:', error);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleModalClose}
      fullWidth
      maxWidth="xs"
      PaperProps={{ className: styles.dialogPaper }}
    >
      {(isLoading || typesLoading) && <LoadingScreen />}

      {/* Header */}
      <DialogTitle disableTypography className={styles.header}>
        <Box className={styles.headerLeft}>
          <Box className={styles.iconContainer}>
            <RequestQuoteIcon className={styles.headerIcon} />
          </Box>
          <Box>
            <Typography variant="h6" className={styles.title}>
              Create Loan Request
            </Typography>
            <Typography variant="body2" className={styles.subtitle}>
              Apply for a new loan request
            </Typography>
          </Box>
        </Box>
        <IconButton
          onClick={handleModalClose}
          size="small"
          className={styles.closeButton}
          disabled={isLoading}
        >
          <CloseIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </DialogTitle>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className={styles.formContainer} noValidate>
        <DialogContent className={styles.content}>
          <Stack spacing={2}>
            {/* Loan Type */}
            <Box>
              <Typography className={styles.label}>Loan Type</Typography>
              <TextField
                select
                fullWidth
                size="small"
                value={formData.loanTypeId}
                onChange={handleChange('loanTypeId')}
                className={styles.inputField}
                error={Boolean(errors.loanTypeId)}
                helperText={errors.loanTypeId}
                SelectProps={{ displayEmpty: true }}
              >
                <MenuItem value="" disabled>
                  Select loan type
                </MenuItem>
                {loanTypes.length > 0 ? (
                  loanTypes.map((type) => (
                    <MenuItem key={type.loanTypeId} value={type.loanTypeId}>
                      {type.typeName} — {type.fixedInterestRate}% p.a.
                    </MenuItem>
                  ))
                ) : (
                  <MenuItem disabled>No loan types available</MenuItem>
                )}
              </TextField>

              {selectedType && (
                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                  Interest Rate: {selectedType.fixedInterestRate}% | Status: {selectedType.isActive ? 'Active' : 'Inactive'}
                </Typography>
              )}
            </Box>

            {/* Requested Amount */}
            <Box>
              <Typography className={styles.label}>Requested Amount (₹)</Typography>
              <TextField
                fullWidth
                size="small"
                type="number"
                placeholder="Enter requested amount"
                value={formData.requestedAmount}
                onChange={handleChange('requestedAmount')}
                className={styles.inputField}
                error={Boolean(errors.requestedAmount)}
                helperText={errors.requestedAmount}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <Typography className={styles.currencySymbol}>₹</Typography>
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            {/* Tenure (Months) */}
            <Box>
              <Typography className={styles.label}>Tenure (Months)</Typography>
              <TextField
                fullWidth
                size="small"
                type="number"
                placeholder="e.g. 12, 24, 36"
                value={formData.tenureMonths}
                onChange={handleChange('tenureMonths')}
                className={styles.inputField}
                error={Boolean(errors.tenureMonths)}
                helperText={errors.tenureMonths}
              />
            </Box>

            {/* Linked Savings Account */}
            <Box>
              <Typography className={styles.label}>Linked Savings Account</Typography>
              <TextField
                select
                fullWidth
                size="small"
                value={formData.linkedSavingsAccountNumber}
                onChange={handleChange('linkedSavingsAccountNumber')}
                className={styles.inputField}
                error={Boolean(errors.linkedSavingsAccountNumber)}
                helperText={errors.linkedSavingsAccountNumber}
                SelectProps={{ displayEmpty: true }}
              >
                <MenuItem value="" disabled>
                  Select active savings account
                </MenuItem>
                {savingsAccounts.length > 0 ? (
                  savingsAccounts.map((acc) => (
                    <MenuItem key={acc.accountNumber} value={acc.accountNumber}>
                      {acc.accountNumber} —{' '}
                      {acc.SavingsAccount?.currentBalance
                        ? `₹${parseFloat(acc.SavingsAccount.currentBalance).toLocaleString('en-IN')}`
                        : 'Balance N/A'}
                    </MenuItem>
                  ))
                ) : (
                  <MenuItem disabled>No active savings accounts</MenuItem>
                )}
              </TextField>
            </Box>

            {/* Purpose */}
            <Box>
              <Typography className={styles.label}>Purpose</Typography>
              <TextField
                fullWidth
                size="small"
                multiline
                rows={2}
                placeholder="e.g. Home renovation, medical expenses..."
                value={formData.purpose}
                onChange={handleChange('purpose')}
                className={styles.inputField}
              />
            </Box>
          </Stack>
        </DialogContent>

        {/* Footer Actions */}
        <DialogActions className={styles.actions}>
          <Button
            onClick={handleModalClose}
            variant="outlined"
            className={styles.cancelBtn}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            className={styles.continueBtn}
            disabled={isLoading}
          >
            Submit Request
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default CreateLoanRequestModal;