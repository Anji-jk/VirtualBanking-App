import React, { useState } from 'react'
import { Container, Box, Typography, Button, Card, CardContent, Stack, Chip, Divider, Grid, TextField, Link } from '@mui/material'
import { useNavigate } from 'react-router-dom';
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import HttpsOutlinedIcon from '@mui/icons-material/HttpsOutlined';
import PanoramaFishEyeIcon from '@mui/icons-material/PanoramaFishEye';
import KeyOutlinedIcon from '@mui/icons-material/KeyOutlined';

import { validateField, validateForm } from '@/utils/RegistrationFormValidation';
import { loginCustomer } from '@/api/auth.api';
import { useAuth } from '@/hooks/useAuth';

import LoadingScreen from '@/components/common/LoadingScreen';

const LOGIN_FORM = {
    customerCode: '',
    password: ''
}

const LoginPage = () => {

    const [loginForm, setLoginForm] = useState(LOGIN_FORM);
    const [errors, setErrors] = useState({});
    const [loading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (event) => {
        const { name, value } = event.target;
        setLoginForm((prev) => ({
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

    const handleSubmit = async (event) => {
        event.preventDefault();

        const formErrors = validateForm(loginForm);
        setErrors(formErrors);

        if (Object.keys(formErrors).length > 0) {
            return;
        }

        try {
            setIsLoading(true);

            const res = await loginCustomer(loginForm);
            console.log(res.data);
            login({
                id: res.data.user.customerId,
                customerCode: res.data.user.customerCode,
                name: res.data.user.customerName,
                role: res.data.user.role,
                userType: 'customer'
            });
            navigate('/customer')
            setLoginForm(LOGIN_FORM);
            setErrors({});
        }
        catch (err) {
            setErrors({
                form: err.response?.data?.message || "Invalid username or password.",
            });
        }
        finally {
            setIsLoading(false);
        }
    }

    const validateProps = (field) => ({
        name: field,
        value: loginForm[field],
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
                <Box sx={{ width: '100%', maxWidth: 650 }}>
                    <Card sx={{ width: '100%' }}>
                        <CardContent sx={{ p: 5 }}>
                            <Stack spacing={2} sx={{ mb: 5, justifyContent: "center", alignItems: "center" }}>
                                <Chip
                                    icon={<VerifiedUserIcon />}
                                    label="Welcome Back"
                                    variant='outlined'
                                    color='primary'
                                    sx={{
                                        background: "rgba(255, 255, 255, 0.7)",
                                        backdropFilter: "blur(8px)",
                                        mb: "26px",
                                        height: "36px",
                                        fontSize: "0.8 rem",
                                        width: "fit-content",
                                    }}
                                />

                                <Typography
                                    component="h1"
                                    variant='h3'
                                    sx={{
                                        textAlign: "center",
                                        lineHeight: 1.1,
                                        mb: 2,
                                        fontWeight: 700
                                    }}>
                                    <span style={{ display: "inline-block" }}>
                                        Login to your{" "}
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
                                    variant='body2'
                                    color='text.secondary'
                                    sx={{ maxWidth: 450 }}>
                                    Enter your Credentials to Login into your account

                                </Typography>

                            </Stack>
                            <Divider sx={{ mb: 5 }}>
                                <PanoramaFishEyeIcon sx={{
                                    fontSize: 14,
                                    color: "primary.main",
                                    bgcolor: "background.paper",
                                    px: 0.5
                                }} />

                            </Divider>
                            <Box component="form" onSubmit={handleSubmit} sx={{ textAlign: 'left' }} >
                                <Grid container spacing={3} sx={{ mt: 1 }}>
                                    <Grid size={12}>
                                        <p style={{ fontWeight: 'bold', margin: '0 0 0 7px' }}>Customer Code* </p>
                                        <TextField
                                            fullWidth
                                            required
                                            placeholder='Enter your customer code'
                                            {...validateProps('customerCode')}
                                            slotProps={{ input: { startAdornment: <AccountCircleOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} /> } }}
                                        />
                                    </Grid>

                                    <Grid size={12}>
                                        <p style={{ fontWeight: 'bold', margin: '0 0 0 7px' }}>Password* </p>
                                        <TextField
                                            fullWidth
                                            required
                                            type='password'
                                            placeholder='Enter your password'
                                            {...validateProps('password')}
                                            slotProps={{ input: { startAdornment: <KeyOutlinedIcon sx={{ mr: 1, color: 'primary.main' }} /> } }}

                                        />
                                    </Grid>

                                    <Grid size={12} sx={{ textAlign: 'right' }}>
                                        <Typography
                                            variant='body2'
                                            sx={{
                                                color: 'primary.main',
                                                fontWeight: 700,
                                            }}
                                        >Forgot Password?</Typography>
                                    </Grid>

                                    <Grid size={12}>
                                        <Button
                                            type='submit'
                                            fullWidth
                                            variant='contained'
                                            size='large'
                                            startIcon={<HttpsOutlinedIcon />}

                                        >Login</Button>

                                    </Grid>

                                    <Grid size={12} sx={{ textAlign: 'center' }}>
                                        <Typography variant="body2" color="primary.main" sx={{ fontWeight: 700 }}>
                                            Already have an account? <Link href="/register">Register</Link>
                                        </Typography>
                                    </Grid>

                                </Grid>


                            </Box>

                        </CardContent>
                    </Card>
                </Box>
            </Box>
            <LoadingScreen open={loading} />
        </Container>

    )
}

export default LoginPage