import React, { useState, useEffect } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Stack,
    IconButton,
    Typography,
    Box,
    MenuItem,
    InputAdornment,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import PersonIcon from "@mui/icons-material/Person";
import styles from "./AddMoneyModal.module.css";

export const AddMoneyModal = ({
    accountNumber = "",
    customerName = "",
    open,
    onClose,
    onSuccess,
}) => {
    const [formData, setFormData] = useState({
        accountNumber: accountNumber,
        accountHolderName: customerName,
        amount: "",
        paymentMethod: "",
        remarks: "",
    });

    const [errors, setErrors] = useState({});

    // Keep form synced when props or modal open status changes
    useEffect(() => {
        if (open) {
            setFormData({
                accountNumber: accountNumber,
                accountHolderName: customerName,
                amount: "",
                paymentMethod: "",
                remarks: "",
            });
            setErrors({});
        }
    }, [open, accountNumber, customerName]);

    const handleChange = (field) => (event) => {
        const value = event.target.value;
        setFormData((prev) => ({ ...prev, [field]: value }));

        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: "" }));
        }
    };

    const handleModalClose = () => {
        setFormData({
            accountNumber: accountNumber,
            accountHolderName: customerName,
            amount: "",
            paymentMethod: "",
            remarks: "",
        });
        setErrors({});
        onClose();
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.accountNumber.toString().trim()) {
            newErrors.accountNumber = "Account number is required.";
        }

        if (!formData.accountHolderName.trim()) {
            newErrors.accountHolderName = "Account holder name is required.";
        }

        if (!formData.amount || Number(formData.amount) <= 0) {
            newErrors.amount = "Please enter a valid amount greater than 0.";
        }

        if (!formData.paymentMethod) {
            newErrors.paymentMethod = "Please select a payment method.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        onSuccess?.(formData);
        handleModalClose();
    };

    return (
        <Dialog
            open={open}
            onClose={handleModalClose}
            fullWidth
            maxWidth="xs"
            PaperProps={{ className: styles.dialogPaper }}
        >
            {/* Modal Header */}
            <DialogTitle disableTypography className={styles.header}>
                <Box className={styles.headerLeft}>
                    <Box className={styles.iconContainer}>
                        <AddCircleIcon className={styles.headerIcon} />
                    </Box>
                    <Box>
                        <Typography variant="h6" className={styles.title}>
                            Add Money
                        </Typography>
                        <Typography variant="body2" className={styles.subtitle}>
                            Deposit money into the account
                        </Typography>
                    </Box>
                </Box>
                <IconButton onClick={handleModalClose} size="small" className={styles.closeButton}>
                    <CloseIcon sx={{ fontSize: 18 }} />
                </IconButton>
            </DialogTitle>

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className={styles.formContainer} noValidate>
                <DialogContent className={styles.content}>
                    <Stack spacing={2}>
                        {/* Account Number */}
                        <Box>
                            <Typography className={styles.label}>Account Number</Typography>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Enter account number"
                                value={formData.accountNumber}
                                disabled
                                className={styles.inputField}
                                error={Boolean(errors.accountNumber)}
                                helperText={errors.accountNumber}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <PersonIcon className={styles.adornmentIcon} />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Box>

                        {/* Account Holder Name */}
                        <Box>
                            <Typography className={styles.label}>Account Holder Name</Typography>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Enter account holder name"
                                value={formData.accountHolderName}
                                disabled
                                className={styles.inputField}
                                error={Boolean(errors.accountHolderName)}
                                helperText={errors.accountHolderName}
                            />
                        </Box>

                        {/* Amount */}
                        <Box>
                            <Typography className={styles.label}>Amount (₹)</Typography>
                            <TextField
                                fullWidth
                                type="number"
                                size="small"
                                placeholder="Enter amount"
                                value={formData.amount}
                                onChange={handleChange("amount")}
                                className={styles.inputField}
                                error={Boolean(errors.amount)}
                                helperText={errors.amount}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <Typography className={styles.currencySymbol}>₹</Typography>
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Box>

                        {/* Payment Method */}
                        <Box>
                            <Typography className={styles.label}>Payment Method</Typography>
                            <TextField
                                select
                                fullWidth
                                size="small"
                                value={formData.paymentMethod}
                                onChange={handleChange("paymentMethod")}
                                className={styles.inputField}
                                error={Boolean(errors.paymentMethod)}
                                helperText={errors.paymentMethod}
                                SelectProps={{ displayEmpty: true }}
                            >
                                <MenuItem value="" disabled>
                                    Select payment method
                                </MenuItem>
                                <MenuItem value="UPI">UPI</MenuItem>
                                <MenuItem value="Net Banking">Net Banking</MenuItem>
                                <MenuItem value="Debit Card">Debit Card</MenuItem>
                                <MenuItem value="Cash / Branch Deposit">Cash / Branch Deposit</MenuItem>
                            </TextField>
                        </Box>

                        {/* Remarks */}
                        <Box>
                            <Typography className={styles.label}>Remarks (Optional)</Typography>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Enter remarks"
                                value={formData.remarks}
                                onChange={handleChange("remarks")}
                                className={styles.inputField}
                            />
                        </Box>
                    </Stack>
                </DialogContent>

                {/* Footer Controls */}
                <DialogActions className={styles.actions}>
                    <Button onClick={handleModalClose} variant="outlined" className={styles.cancelBtn}>
                        Cancel
                    </Button>
                    <Button type="submit" variant="contained" className={styles.continueBtn}>
                        Continue
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};