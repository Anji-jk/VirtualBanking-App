import React from 'react'
import { Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography, Divider, IconButton, Tooltip } from '@mui/material'
import { NavLink, useLocation } from 'react-router-dom'
import SpaceDashboardOutlinedIcon from '@mui/icons-material/SpaceDashboardOutlined'
import HowToRegOutlinedIcon from '@mui/icons-material/HowToRegOutlined'
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined'
import FolderOffOutlinedIcon from '@mui/icons-material/FolderOffOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined'
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined'
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined'
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

import styles from '@/components/layout/Navbar.module.css'

const EXPANDED_WIDTH = 260;
const COLLAPSED_WIDTH = 72;

// Single source of truth for nav items — ManagerLayout's mobile drawer
const NAV_ITEMS = [
    { label: 'Dashboard', path: '/manager', icon: <SpaceDashboardOutlinedIcon /> },
    { label: 'Registration Queue', path: '/manager/registration-queue', icon: <HowToRegOutlinedIcon /> },
    { label: 'Account & Loan Queue', path: '/manager/account-loan-queue', icon: <AccountBalanceOutlinedIcon /> },
    { label: 'Closure Queue', path: '/manager/closure-queue', icon: <FolderOffOutlinedIcon /> },
    { label: 'Customer Management', path: '/manager/customers', icon: <GroupsOutlinedIcon /> },
    { label: 'Reports', path: '/manager/reports', icon: <AssessmentOutlinedIcon /> },
    // Audit Logs deliberately omitted — no viewer built in this phase (Section 5.6)
    { label: 'Settings', path: '/manager/settings', icon: <SettingsOutlinedIcon /> },

];

const Sidebar = ({ collapsed, onToggle, onLogout }) => {
    const location = useLocation();

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH,
                flexShrink: 0,
                mb: 0,
                '& .MuiDrawer-paper': {
                    width: collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH,
                    boxSizing: 'border-box',
                    backdropFilter: 'blur(20px)',
                    boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
                    color: 'rgba(255,255,255,0.85)',
                    border: 'none',
                    overflowY: "auto",
                    overflowX: "hidden",

                    // Firefox
                    scrollbarWidth: "thin",
                    scrollbarColor: "rgba(76,29,149, 0.7) transparent",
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
                },
            }}
        >
            {/* Logo */}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: collapsed ? "column" : "row",
                    alignItems: "center",
                    justifyContent: collapsed ? "center" : "space-between",
                    px: collapsed ? 1 : 2,
                    py: 2,
                    gap: collapsed ? 1.5 : 0,
                }}
            >
                {/* Logo */}
                {!collapsed ? (
                    <Box
                        className={styles.logo}
                        aria-label="VTBank home"
                    >
                        <span className={styles.logoMark}>
                            <AccountBalanceOutlinedIcon fontSize="small" />
                        </span>

                        <span className={styles.logoText}>
                            VT
                            <span className={styles.logoAccent}>
                                Bank
                            </span>
                        </span>
                    </Box>
                ) : (
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        <span className={styles.logoMark}>
                            <AccountBalanceOutlinedIcon fontSize="small" />
                        </span>
                    </Box>
                )}

                {/* Collapse / Expand Button */}
                <IconButton
                    onClick={onToggle}
                    sx={{
                        width: 38,
                        height: 38,
                        borderRadius: 2,
                        bgcolor: "#6D28D9",
                        color: "#fff",
                        transition: "all .25s ease",

                        "&:hover": {
                            bgcolor: "#4C1D95",
                        },

                        "&:active": {
                            transform: "scale(.95)",
                        },
                    }}
                >
                    {collapsed ? (
                        <ChevronRightIcon fontSize="small" />
                    ) : (
                        <ChevronLeftIcon fontSize="small" />
                    )}
                </IconButton>
            </Box>


            <Box sx={{ background: 'linear-gradient(180deg, #23105D 0%,#2A136B 40%,#24105C 100%)' }}>

                <List
                    sx={{
                        flexGrow: 1,
                        px: 1.5,
                        py: 2,
                    }}
                >
                    {NAV_ITEMS.map((item) => {
                        const active =
                            location.pathname === item.path;

                        return (
                            <Tooltip
                                key={item.path}
                                title={collapsed ? item.label : ""}
                                placement="right"
                            >
                                <ListItemButton
                                    component={NavLink}
                                    to={item.path}
                                    sx={{
                                        minHeight: 48,

                                        justifyContent: collapsed
                                            ? "center"
                                            : "flex-start",

                                        px: collapsed ? 2 : 2.5,
                                        mb: 1,
                                        borderRadius: 0.7,

                                        color: active
                                            ? "#fff"
                                            : "rgba(255,255,255,.75)",

                                        background: active
                                            ? "linear-gradient(135deg, #6F38F7 0%, #5A22D8 55%, #4920C4 100%);"
                                            : "transparent",

                                        "&:hover": {
                                            background:
                                                "rgba(255,255,255,.1)",
                                        },
                                    }}
                                >
                                    <ListItemIcon
                                        sx={{
                                            color: "inherit",

                                            minWidth: 0,

                                            mr: collapsed ? 0 : 2,

                                            justifyContent: "center",
                                        }}
                                    >
                                        {item.icon}
                                    </ListItemIcon>

                                    {!collapsed && (
                                        <ListItemText
                                            primary={item.label}
                                        />
                                    )}
                                </ListItemButton>
                            </Tooltip>
                        );
                    })}
                </List>

                <Divider
                    sx={{
                        borderColor: "rgba(255,255,255,.12)",
                    }}
                />

                <List sx={{ px: 1.5, py: 2 }}>
                    <Tooltip
                        title={collapsed ? "Logout" : ""}
                        placement="right"
                    >
                        <ListItemButton
                            onClick={onLogout}
                            sx={{
                                borderRadius: 3,

                                justifyContent: collapsed
                                    ? "center"
                                    : "flex-start",

                                color: "rgba(255,255,255,.8)",

                                "&:hover": {
                                    background:
                                        "rgba(255,255,255,.1)",
                                },
                            }}
                        >
                            <ListItemIcon
                                sx={{
                                    color: "inherit",
                                    minWidth: 0,
                                    mr: collapsed ? 0 : 2,
                                }}
                            >
                                <LogoutOutlinedIcon />
                            </ListItemIcon>

                            {!collapsed && (
                                <ListItemText primary="Logout" />
                            )}
                        </ListItemButton>
                    </Tooltip>
                </List>

                {/* Nav items */}
                {/* <List sx={{ px: 2, flexGrow: 1 }}>
                    {NAV_ITEMS.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <ListItemButton
                                key={item.path}
                                component={NavLink}
                                to={item.path}
                                sx={{
                                    borderRadius: '10px',
                                    mb: 0.5,
                                    color: isActive ? '#fff' : 'rgba(255,255,255,0.7)',
                                    background: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
                                    '&:hover': { background: 'rgba(255,255,255,0.1)' },
                                }}
                            >
                                <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText
                                    primary={item.label}
                                    slotProps={{ primary: { fontSize: '0.9rem', fontWeight: isActive ? 600 : 400 } }}
                                />
                            </ListItemButton>
                        );
                    })}
                </List>

               
                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />
                <List sx={{ px: 2, py: 2 }}>
                    <ListItemButton
                        onClick={onLogout}
                        sx={{ borderRadius: '10px', color: 'rgba(255,255,255,0.7)', '&:hover': { background: 'rgba(255,255,255,0.1)' } }}
                    >
                        <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                            <LogoutOutlinedIcon />
                        </ListItemIcon>
                        <ListItemText primary="Logout" />
                    </ListItemButton>
                </List> */}

            </Box>
        </Drawer>
    )
}

export default Sidebar
export { EXPANDED_WIDTH, COLLAPSED_WIDTH };