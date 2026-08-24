import React, { useState } from "react";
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
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import styles from "./SendMoneyModal.module.css";

const initialFormState = {
    beneficiaryName: "",
    accountNumber: "",
    confirmAccountNumber: "",
    transferMethod: "",
    ifscCode: "",
    amount: "",
    remarks: "",
};

export const SendMoneyModal = ({ open, onClose, onSuccess }) => {
    const [formData, setFormData] = useState(initialFormState);
    const [errors, setErrors] = useState({});

    const handleChange = (field) => (event) => {
        const value = event.target.value;
        setFormData((prev) => ({ ...prev, [field]: value }));

        // Real-time error clearing
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: "" }));
        }

        // Live account matching check when user types in confirmation field
        if (field === "confirmAccountNumber" || field === "accountNumber") {
            const accToCompare = field === "accountNumber" ? formData.confirmAccountNumber : formData.accountNumber;
            if (accToCompare && value !== accToCompare) {
                setErrors((prev) => ({ ...prev, confirmAccountNumber: "Account numbers do not match." }));
            } else {
                setErrors((prev) => ({ ...prev, confirmAccountNumber: "" }));
            }
        }
    };

    const handleModalClose = () => {
        setFormData(initialFormState);
        setErrors({});
        onClose();
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.beneficiaryName.trim()) {
            newErrors.beneficiaryName = "Beneficiary name is required.";
        }

        if (!formData.accountNumber.trim()) {
            newErrors.accountNumber = "Account number or UPI ID is required.";
        }

        if (!formData.confirmAccountNumber.trim()) {
            newErrors.confirmAccountNumber = "Please confirm the account number or UPI ID.";
        } else if (formData.accountNumber.trim() !== formData.confirmAccountNumber.trim()) {
            newErrors.confirmAccountNumber = "Account numbers do not match.";
        }

        if (!formData.transferMethod) {
            newErrors.transferMethod = "Please select a transfer method.";
        }

        if (!formData.amount || Number(formData.amount) <= 0) {
            newErrors.amount = "Please enter a valid amount greater than 0.";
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
            maxWidth="sm"
            PaperProps={{ className: styles.dialogPaper }}
        >
            {/* Modal Header */}
            <DialogTitle disableTypography className={styles.header}>
                <Box className={styles.headerLeft}>
                    <Box className={styles.iconContainer}>
                        <SendOutlinedIcon sx={{ fontSize: 22 }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" className={styles.title}>
                            Send Money
                        </Typography>
                        <Typography variant="body2" className={styles.subtitle}>
                            Transfer money to any bank account using NEFT, IMPS or UPI.
                        </Typography>
                    </Box>
                </Box>
                <IconButton onClick={handleModalClose} size="small" className={styles.closeButton}>
                    <CloseIcon sx={{ fontSize: 20 }} />
                </IconButton>
            </DialogTitle>

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className={styles.formContainer} noValidate>
                <DialogContent className={styles.content}>
                    <Stack spacing={2}>
                        {/* Beneficiary Name */}
                        <Box>
                            <Typography className={styles.label}>Beneficiary Name</Typography>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Enter beneficiary name"
                                value={formData.beneficiaryName}
                                onChange={handleChange("beneficiaryName")}
                                className={styles.inputField}
                                error={Boolean(errors.beneficiaryName)}
                                helperText={errors.beneficiaryName}
                            />
                        </Box>

                        {/* Account Number / UPI ID */}
                        <Box>
                            <Typography className={styles.label}>Account Number</Typography>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Enter account number or UPI ID"
                                value={formData.accountNumber}
                                onChange={handleChange("accountNumber")}
                                className={styles.inputField}
                                error={Boolean(errors.accountNumber)}
                                helperText={errors.accountNumber}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <AccountCircleIcon sx={{ color: "#94A3B8", fontSize: 20 }} />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </Box>

                        {/* Confirm Account Number / UPI ID */}
                        <Box>
                            <Typography className={styles.label}>Confirm Account Number</Typography>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Re-enter account number or UPI ID"
                                value={formData.confirmAccountNumber}
                                onChange={handleChange("confirmAccountNumber")}
                                className={styles.inputField}
                                error={Boolean(errors.confirmAccountNumber)}
                                helperText={errors.confirmAccountNumber}
                            />
                        </Box>

                        {/* Transfer Method & IFSC Code Row */}
                        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                            <Box sx={{ flex: 1 }}>
                                <Typography className={styles.label}>Transfer Method</Typography>
                                <TextField
                                    select
                                    fullWidth
                                    size="small"
                                    value={formData.transferMethod}
                                    onChange={handleChange("transferMethod")}
                                    className={styles.inputField}
                                    error={Boolean(errors.transferMethod)}
                                    helperText={errors.transferMethod}
                                    SelectProps={{ displayEmpty: true }}
                                >
                                    <MenuItem value="" disabled>Select transfer method</MenuItem>
                                    <MenuItem value="UPI">UPI</MenuItem>
                                    <MenuItem value="IMPS">IMPS</MenuItem>
                                    <MenuItem value="NEFT">NEFT</MenuItem>
                                    <MenuItem value="RTGS">RTGS</MenuItem>
                                </TextField>
                            </Box>

                            <Box sx={{ flex: 1 }}>
                                <Typography className={styles.label}>IFSC Code (Optional)</Typography>
                                <TextField
                                    fullWidth
                                    size="small"
                                    placeholder="Enter IFSC code"
                                    value={formData.ifscCode}
                                    onChange={handleChange("ifscCode")}
                                    className={styles.inputField}
                                />
                            </Box>
                        </Stack>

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