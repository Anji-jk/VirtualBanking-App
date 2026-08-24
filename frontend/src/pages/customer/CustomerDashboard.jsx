import React from 'react'
import { Box, Typography } from '@mui/material'
import { useCustomerDashboard } from '@/hooks/customer/useCustomerDashboard'
import WavingHandRoundedIcon from "@mui/icons-material/WavingHandRounded";

const formatLastLogin = (date) => {
    if (!date) return "Never";

    return new Date(date).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
    });
};


const CustomerDashboard = () => {

    const dashboard = useCustomerDashboard();
    const profile = dashboard.profile;

    console.log("profile", profile);

    return (
        <Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                <Typography
                    variant="body1"
                    sx={{
                        fontSize: "1rem",
                        fontWeight: 500,
                        color: "text.secondary",
                        lineHeight: 1.2,
                    }}
                >
                    Welcome back,
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 800,
                            color: "#1B1F5E",
                            lineHeight: 1.15,
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Good Morning, {profile.firstName}
                    </Typography>

                    <Typography
                        component="span"
                        sx={{
                            fontSize: "2rem",
                            lineHeight: 1,
                        }}
                    >
                        👋
                    </Typography>
                </Box>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        mt: 0.5,
                    }}
                >
                    <Typography
                        variant="body1"
                        sx={{
                            color: "text.secondary",
                            fontWeight: 500,
                        }}
                    >
                        Customer ID:{" "}
                        <Box
                            component="span"
                            sx={{
                                color: "#5A5F9D",
                                fontWeight: 600,
                            }}
                        >
                            {profile.customerCode}
                        </Box>
                    </Typography>

                    <Typography
                        sx={{
                            color: "#B0B4C7",
                            fontSize: "0.8rem",
                        }}
                    >
                        •
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{
                            color: "text.secondary",
                            fontWeight: 500,
                        }}
                    >
                        Last Login:{" "}
                        <Box
                            component="span"
                            sx={{
                                color: "#40476D",
                                fontWeight: 600,
                            }}
                        >
                            {formatLastLogin(profile.lastLoginAt)}
                        </Box>
                    </Typography>
                </Box>
            </Box>



        </Box>
    )
}

export default CustomerDashboard