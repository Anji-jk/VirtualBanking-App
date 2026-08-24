import { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    MenuItem,
    FormControl,
    InputLabel,
    Select,
    Stack,
    InputAdornment,
} from "@mui/material";

import LoadingScreen from "@/components/common/LoadingScreen";

const CreateAccountModal = ({ open, onClose, onSubmit, isLoading, customerId }) => {
    const [formData, setFormData] = useState({
        accountType: "savings",
        initialDeposit: "0.00",
        withdrawalLimit: "",
        currency: "INR",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            customerId: Number(customerId),
            accountType: formData.accountType,
            currency: formData.currency,
            currentBalance: parseFloat(formData.initialDeposit) || 0,
            withdrawalLimit: parseFloat(formData.withdrawalLimit) || 0,
        };

        try {
            await onSubmit(payload);
            onClose();
        } catch (error) {
            console.error("Failed to create account:", error);
        }
    };

    console.log("Loading",isLoading)
    return (
        <Dialog open={open} onClose={isLoading ? undefined : onClose} maxWidth="sm" fullWidth>
            {/* Overlay loading screen using the hook's loading state */}
            {isLoading && <LoadingScreen />}

            <DialogTitle fontWeight={700}>Create Account</DialogTitle>

            <form onSubmit={handleSubmit}>
                <DialogContent dividers>
                    <Stack spacing={2.5}>
                        <FormControl fullWidth size="small">
                            <InputLabel id="account-type-label">Account Type</InputLabel>
                            <Select
                                labelId="account-type-label"
                                name="accountType"
                                value={formData.accountType}
                                label="Account Type"
                                onChange={handleChange}
                                required
                            >
                                <MenuItem value="savings">Savings Account</MenuItem>
                                <MenuItem value="loan">Loan Account</MenuItem>
                            </Select>
                        </FormControl>

                        <FormControl fullWidth size="small">
                            <InputLabel id="currency-label">Currency</InputLabel>
                            <Select
                                labelId="currency-label"
                                name="currency"
                                value={formData.currency}
                                label="Currency"
                                onChange={handleChange}
                                required
                            >
                                <MenuItem value="INR">INR (₹)</MenuItem>
                            </Select>
                        </FormControl>

                        <TextField
                            label="Initial Deposit"
                            name="initialDeposit"
                            type="number"
                            value={formData.initialDeposit}
                            onChange={handleChange}
                            fullWidth
                            size="small"
                            required
                            InputProps={{
                                startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                            }}
                        />

                        {formData.accountType === "savings" && (
                                <TextField
                                    label="Daily Withdrawal Limit"
                                    name="withdrawalLimit"
                                    type="number"
                                    value={formData.withdrawalLimit}
                                    onChange={handleChange}
                                    fullWidth
                                    size="small"
                                    InputProps={{
                                        startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                                    }}
                                />
    
                        )}
                    </Stack>
                </DialogContent>

                <DialogActions sx={{ px: 3, py: 2 }}>
                    <Button onClick={onClose} color="inherit" disabled={isLoading}>
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={isLoading}
                        sx={{ bgcolor: "#7e22ce", "&:hover": { bgcolor: "#6b21a8" } }}
                    >
                        Create Account
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default CreateAccountModal;