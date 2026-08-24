import React, { useState, useMemo } from 'react'
import { Box, Container, Typography, Button, Card, CardContent, Stack, Chip, Divider, Grid, TextField, MenuItem, Checkbox, FormControlLabel, Link } from "@mui/material";
import { State, City } from 'country-state-city';
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import PanoramaFishEyeIcon from '@mui/icons-material/PanoramaFishEye';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import MailOutlineOutlinedIcon from '@mui/icons-material/MailOutlineOutlined';
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import EightteenMpOutlinedIcon from '@mui/icons-material/EightteenMpOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import LocationCityOutlinedIcon from '@mui/icons-material/LocationCityOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import ListAltOutlinedIcon from '@mui/icons-material/ListAltOutlined';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

import { validateField, validateForm } from '@/utils/RegistrationFormValidation';
import { register } from '@/api/auth.api';
import LoadingScreen from '@/components/common/LoadingScreen';
import Toast from "@/components/common/Toast";

const ACCOUNT_TYPES = [
    { value: 'savings', label: 'Savings Account' },
    { value: 'loan', label: 'Loan Account' },
];

const INITIAL_FORM = {
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    dateOfBirth: '',
    aadhaarId: '',
    address: '',
    city: '',
    state: '',
    country: 'India',
    postalCode: '',
    intendedAccountType: ''
}



const RegisterPage = () => {
    const [form, setForm] = useState(INITIAL_FORM);
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [errors, setErrors] = useState({});
    const [selectedStateCode, setSelectedStateCode] = useState('');
    const [loading, setIsLoading] = useState(false);
    // India's states — computed once, never changes during the component's life.
    const indianStates = useMemo(() => State.getStatesOfCountry('IN'), []);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleBlur = (event) => {
        const { name, value } = event.target;

        setErrors((prev) => ({
            ...prev,
            [name]: validateField(name, value),
        }))
    };

    const handleStateChange = (event) => {
        const isoCode = event.target.value;
        setForm((prev) => ({ ...prev, state: isoCode, city: '' }));
        setSelectedStateCode(isoCode);
        setErrors((prev) => ({ ...prev, state: validateField('state', isoCode), city: '' }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const formErrors = validateForm(form);
        setErrors(formErrors);

        if (Object.keys(formErrors).length > 0) {
            return; // stop here — don't call the API with known-bad data
        }

        // post form data

        try {
            setIsLoading(true);

            const res = await register(form);
            console.log(res.data);
            Toast.success("Registration successful.");

            setForm(INITIAL_FORM);
            setErrors({});

            // window.location.reload();
        } catch (err) {
            console.error(err.response?.data);
            Toast.error("Something went wrong.");
        } finally {
            setIsLoading(false);
        }
    }

    const validateProps = (field) => ({
        name: field,
        value: form[field] ?? "",
        onChange: handleChange,
        onBlur: handleBlur,
        error: Boolean(errors[field]),
        helperText: errors[field] || " ",
    });

    return (
        <Container maxWidth="md">
            <Box
                sx={{
                    minHeight: "72vh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    gap: 2,
                    py: 3 
                }}
            >
                <Box sx={{ width: '100%', maxWidth: 850 }}>
                    <Card sx={{ width: "100%" }}>
                        <CardContent sx={{ p: 5 }}>
                            <Stack
                                spacing={2}
                                sx={{ mb: 5, alignItems: 'center', justifyContent: 'center' }}
                            >
                                <Chip
                                    icon={<VerifiedUserIcon />}
                                    label="Secure • Simple • Seamless"
                                    variant="outlined"
                                    color="primary"
                                    sx={{
                                        background: "rgba(255, 255, 255, 0.7)",
                                        backdropFilter: "blur(8px)",
                                        mb: "26px",
                                        height: "36px",
                                        fontSize: "0.8rem",
                                        width: "fit-content",
                                    }}
                                />
                                <Typography
                                    component="h1"
                                    variant="h3"
                                    sx={{
                                        textAlign: "center",
                                        lineHeight: 1.1,
                                        mb: 2,
                                        fontWeight: 700,
                                    }}
                                >
                                    <span style={{ display: "inline-block" }}>
                                        Create your{" "}
                                        <Box
                                            component="span"
                                            sx={{
                                                background: "linear-gradient(120deg,#6D28D9,#4C1D95)",
                                                WebkitBackgroundClip: "text",
                                                WebkitTextFillColor: "transparent",
                                            }}
                                        >
                                            account
                                        </Box>
                                    </span>
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ maxWidth: 450 }}
                                >
                                    Fill in your personal information to open a secure
                                    VTBank savings account.
                                </Typography>
                            </Stack>
                            <Divider sx={{ mb: 4 }} >
                                <PanoramaFishEyeIcon sx={{
                                    fontSize: 14,
                                    color: "primary.main",
                                    bgcolor: "background.paper",
                                    px: 0.5
                                }} />
                            </Divider>
                            <Box component="form" onSubmit={handleSubmit} sx={{ textAlign: 'left' }}>
                                <Grid container spacing={3} sx={{ mt: 1 }}>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <p style={{ fontWeight: 'bold', margin: '0 0 0 7px' }}> First Name</p>
                                        <TextField
                                            fullWidth
                                            required
                                            placeholder="Enter your first name"
                                            {...validateProps('firstName')}
                                            slotProps={{ input: { startAdornment: <PersonOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} /> } }}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <p style={{ fontWeight: 'bold', margin: '0 0 0 7px' }}>Last Name</p>
                                        <TextField
                                            fullWidth
                                            required
                                            placeholder='Enter Your last name'
                                            {...validateProps('lastName')}
                                            slotProps={{ input: { startAdornment: <PersonOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} /> } }}
                                        />

                                    </Grid>

                                    <Grid size={12}>
                                        <p style={{ fontWeight: 'bold', margin: '0 0 0 7px' }}>Email Id *</p>
                                        <TextField
                                            fullWidth
                                            required
                                            placeholder='Enter your email'
                                            {...validateProps('email')}
                                            slotProps={{ input: { startAdornment: <MailOutlineOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} /> } }}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <p style={{ fontWeight: 'bold', margin: '0 0 0 7px' }}>Phone No. *</p>
                                        <TextField
                                            fullWidth
                                            required
                                            placeholder='Enter Phone Number'
                                            {...validateProps('phoneNumber')}
                                            slotProps={{ input: { startAdornment: <LocalPhoneOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} /> } }}
                                        />

                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <p style={{ fontWeight: 'bold', margin: '0 0 0 7px' }}>Date of Birth*</p>
                                        <TextField
                                            fullWidth
                                            required
                                            type='date'
                                            {...validateProps('dateOfBirth')}
                                            InputLabelProps={{ shrink: true }}
                                            slotProps={{ input: { startAdornment: <CalendarTodayOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} /> } }}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12 }}>
                                        <p style={{ fontWeight: 'bold', margin: '0 0 0 7px' }}>Aadhaar Id*</p>
                                        <TextField
                                            fullWidth
                                            required
                                            {...validateProps('aadhaarId')}
                                            placeholder='Enter 12 digit Aadhar number'
                                            slotProps={{ input: { startAdornment: <EightteenMpOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} /> } }}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12 }}>
                                        <p style={{ fontWeight: 'bold', margin: '0 0 0 7px' }}>Address*</p>
                                        <TextField
                                            fullWidth
                                            required
                                            placeholder='Enter address'
                                            {...validateProps('address')}
                                            slotProps={{ input: { startAdornment: <LocationOnOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} /> } }}

                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <p style={{ fontWeight: 'bold', margin: '0 0 0 7px' }}>City*</p>
                                        <TextField
                                            fullWidth
                                            required
                                            placeholder='Enter City'
                                            {...validateProps('city')}
                                            slotProps={{ input: { startAdornment: <LocationCityOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} /> } }}

                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <p style={{ fontWeight: 'bold', margin: '0 0 0 7px' }}>State*</p>
                                        <TextField
                                            fullWidth
                                            required
                                            select
                                            value={selectedStateCode}
                                            onChange={handleStateChange}
                                            error={Boolean(errors.state)}
                                            helperText={errors.state}
                                            slotProps={{
                                                input: {
                                                    startAdornment: <MapOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} />,
                                                },
                                                select: {
                                                    displayEmpty: true,
                                                    MenuProps: { PaperProps: { sx: { maxHeight: 300 } } },
                                                },
                                            }}
                                        >
                                            <MenuItem value="" disabled >Select State</MenuItem>
                                            {indianStates.map((state) => (
                                                <MenuItem key={state.isoCode} value={state.name}>{state.name}</MenuItem>
                                            ))}
                                        </TextField>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <p style={{ fontWeight: 'bold', margin: '0 0 0 7px' }}>Country*</p>
                                        <TextField
                                            fullWidth
                                            required
                                            select
                                            placeholder='Select Country'
                                            value="India"
                                            {...validateProps('country')}
                                            slotProps={{ input: { startAdornment: <LanguageOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} /> } }}
                                        >
                                            <MenuItem value="India">India</MenuItem>
                                        </TextField>
                                    </Grid>

                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <p style={{ fontWeight: 'bold', margin: '0 0 0 7px' }}>Postal Code*</p>
                                        <TextField
                                            fullWidth
                                            required
                                            placeholder='Enter Postal Code'
                                            {...validateProps('postalCode')}
                                            slotProps={{ input: { startAdornment: <ListAltOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} /> } }}
                                        />
                                    </Grid>

                                    <Grid size={{ xs: 12 }}>
                                        <p style={{ fontWeight: 'bold', margin: '0 0 0 7px' }}>Account Type*</p>
                                        <TextField
                                            fullWidth
                                            required
                                            select
                                            placeholder='Select Account Type'
                                            slotProps={{
                                                input: {
                                                    startAdornment: <AccountBalanceOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} />,
                                                },
                                                select: {
                                                    displayEmpty: true,

                                                },
                                            }}
                                            {...validateProps('intendedAccountType')}
                                        >
                                            <MenuItem value="" disabled>Select account type*</MenuItem>
                                            {ACCOUNT_TYPES.map((type) => (
                                                <MenuItem key={type.value} value={type.value}>{type.label}</MenuItem>
                                            ))}

                                        </TextField>
                                    </Grid>

                                    <Grid size={12}>
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={agreedToTerms}
                                                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                                                />
                                            }
                                            label={
                                                <Typography variant="body2">
                                                    I agree to the <Link href="#">Terms & Conditions</Link> and{" "}
                                                    <Link href="#">Privacy Policy</Link>
                                                </Typography>
                                            }
                                        />
                                    </Grid>

                                    <Grid size={12}>
                                        <Button
                                            type="submit"
                                            fullWidth
                                            variant="contained"
                                            size="large"
                                            disabled={!agreedToTerms}
                                            startIcon={<LockOutlinedIcon />}
                                            sx={{
                                                py: 1.7,
                                                background: "linear-gradient(120deg,#6D28D9,#4C1D95)",
                                                textTransform: 'none',
                                                fontSize: '1rem',
                                                "&.Mui-disabled": {
                                                    color: "#9CA3AF",
                                                    background: "#E5E7EB",
                                                },
                                            }}
                                        >
                                            Create Account
                                        </Button>
                                    </Grid>

                                    <Grid size={12} sx={{ textAlign: 'center' }}>
                                        <Typography variant="body2" color="primary.main" sx={{fontWeight: 700}}>
                                            Already have an account? <Link href="/login">Login</Link>
                                        </Typography>
                                    </Grid>


                                </Grid>
                            </Box>
                        </CardContent>
                    </Card>
                </Box>
            </Box>

            <LoadingScreen open={loading} />
        </Container >

    )
}

export default RegisterPage