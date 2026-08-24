import React, { useState } from 'react'
import {
    Box, Card, CardContent, Typography, Tabs, Tab, TableContainer, Table, TableHead, TableBody,
    TableRow, TableCell, Avatar, IconButton, Link,
    Alert
} from '@mui/material'
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import StatusBadge from '@/components/common/StatusBadge';

import LoadingTab from '@/components/common/LoadingTab';

//{ tabs, onApprove, onReject, onViewAll }
const avatarColors = [
    "#F44336",
    "#E91E63",
    "#9C27B0",
    "#673AB7",
    "#3F51B5",
    "#2196F3",
    "#009688",
    "#4CAF50",
    "#FF9800",
    "#795548",
];

const maskEmail = (email) => {
    if (!email) return "";

    const [username, domain] = email.split("@");

    return `${username.slice(0, 2)}XXXXXX@${domain}`;
};

const ApprovalQueueTable = ({ tabs, isLoading, onApprove, onReject, onViewAll }) => {
    const [activeTab, setActiveTab] = useState(0);
    const currentTab = tabs[activeTab];

    return (
        <Card sx={{ mt: 3, mb: 3, borderRadius: '10px' }}>
            <CardContent>
                <Box sx={{ display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant='h5'> Approval Queues</Typography>
                    <Link component="button"
                        onClick={() => onViewAll(currentTab.key)}
                        sx={{ fontSize: '0.85rem', fontWeight: 600, color: 'primary.main' }}>
                        View All &gt;
                    </Link>
                </Box>


                {isLoading ? (
                    <Box sx={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                    }}>
                        <LoadingTab />

                    </Box>
                ) : (
                    <Box>
                        <Tabs
                            value={activeTab}
                            onChange={(e, value) => setActiveTab(value)}
                            sx={{
                                bgcolor: "#F8F2FF",
                                borderRadius: "10px",
                                mb: 2,
                                mt: 2,
                                minHeight: 44,
                                width: "fit-content",

                                "& .MuiTabs-indicator": {
                                    height: 3,
                                    borderRadius: "3px 3px 0 0",
                                    backgroundColor: "#6D4CFF",
                                },

                                "& .MuiTab-root": {
                                    minHeight: 36,
                                    minWidth: 140,
                                    px: 3,
                                    textTransform: "none",
                                    fontSize: "0.95rem",
                                    fontWeight: 600,
                                    color: "#6B7280",
                                    borderRadius: '10px',
                                    transition: "all 0.2s ease",
                                },

                                "& .Mui-selected": {
                                    color: "#6D4CFF !important",
                                    bgcolor: "white"
                                },
                            }}
                        >
                            {tabs.map((tab) => (
                                <Tab key={tab.key} label={`${tab.label} (${tab.count})`} />
                            ))}
                        </Tabs>

                        <TableContainer sx={{
                            maxHeight: 420,
                            overflowY: "auto",
                            overflowX: "hidden",

                            // Firefox
                            scrollbarWidth: "thin",
                            scrollbarColor: "rgba(76,29,149,0.7) transparent",

                            // Chrome, Edge, Safari
                            "&::-webkit-scrollbar": {
                                width: "8px",
                            },

                            "&::-webkit-scrollbar-track": {
                                background: "transparent",
                                margin: "10px 0",
                            },

                            "&::-webkit-scrollbar-thumb": {
                                background: "rgba(255,255,255,0.28)",
                                borderRadius: "50px",
                                transition: "background 0.3s ease",
                            },

                            "&::-webkit-scrollbar-thumb:hover": {
                                background: "rgba(255,255,255,0.5)",
                            },
                        }}
                        >
                            <Table stickyHeader sx={{ borderRadius: '10px' }}>
                                <TableHead sx={{ bgcolor: "#F8F2FF" }}>
                                    <TableRow>
                                        <TableCell>Customer</TableCell>
                                        <TableCell>Customer Code</TableCell>
                                        <TableCell>Request Type</TableCell>
                                        <TableCell>Submitted On</TableCell>
                                        <TableCell>Status</TableCell>
                                        <TableCell>Actions</TableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {currentTab.rows.slice(0, 5).map((row) => (
                                        <TableRow key={row.id} hover>
                                            
                                            <TableCell>
                                                <Box sx={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', gap: 2 }}>
                                                    <Avatar sx={{
                                                        bgcolor: avatarColors[row.id % avatarColors.length],
                                                    }}>
                                                        {row.customerName.charAt(0).toUpperCase()}
                                                    </Avatar>
                                                    <Box>
                                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                            {row.customerName}
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {maskEmail(row.customerEmail)}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </TableCell>
                                            <TableCell>{row.customerCode || 'null'}</TableCell>

                                            <TableCell><StatusBadge value={row.requestType.charAt(0).toUpperCase() + row.requestType.slice(1)}/></TableCell>
                                            <TableCell>{row.submittedOn}</TableCell>
                                            <TableCell><StatusBadge value={row.status.charAt(0).toUpperCase() + row.status.slice(1)} /></TableCell>
                                            <TableCell>

                                                <IconButton
                                                    size="small"
                                                    onClick={() => onApprove(row, currentTab.key)}
                                                    sx={{ color: 'success.main', bgcolor: 'success.lighter', mr: 1, border: '1px solid', borderColor: 'success.dark' }}
                                                >
                                                    <CheckIcon fontSize="small" />
                                                </IconButton>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => onReject(row, currentTab.key)}
                                                    sx={{ color: 'error.main', bgcolor: 'error.lighter', mr: 1, border: '1px solid', borderColor: 'error.dark' }}
                                                >
                                                    <CloseIcon fontSize="small" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                    }

                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Box>
                )}

            </CardContent >
        </Card >
    );
};

export default ApprovalQueueTable