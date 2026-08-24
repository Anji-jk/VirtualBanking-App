import React from "react";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import AddCircleIcon from '@mui/icons-material/AddCircle';
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import StatsCards from "@/components/common/StatCards";
import {Box, Typography } from "@mui/material";

const TransactionActions = ({
    onSendMoney,
    onAddMoney,
    onSelfTransfer,
    onRequestStatement,
    onPayBills,
    onMoreActivities,
}) => {
    const actionCards = [
        {
            key: "send-money",
            title: "Send Money",
            icon: SendOutlinedIcon,
            iconBg: "#F3E8FF",
            iconColor: "#7C3AED",
            onClick: onSendMoney,
        },
        {
            key: "add-money",
            title: "Add Money",
            icon: AddCircleIcon,
            iconBg: "#DCFCE7",
            iconColor: "#16A34A",
            onClick: onAddMoney,
        },
        {
            key: "self-transfer",
            title: "Self Transfer",
            icon: CompareArrowsIcon,
            iconBg: "#EFF6FF",
            iconColor: "#2563EB",
            onClick: onSelfTransfer,
        },

        {
            key: "pay-bills",
            title: "Pay Bills",
            icon: ReceiptLongOutlinedIcon,
            iconBg: "#FFE4E6",
            iconColor: "#E11D48",
            onClick: onPayBills,
        },

    ];

    return (
        <Box sx={{ mb: 3, width: "100%", background:"1px white", borderRadius: 0.5 , px: 2,py:2}}>
            <Typography
                variant="h6"
                sx={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "#1E1B4B",
                    mb: 1.5,
                }}
            >
                Actions
            </Typography>
            <StatsCards cards={actionCards} />
        </Box>
    );
};

export default TransactionActions;