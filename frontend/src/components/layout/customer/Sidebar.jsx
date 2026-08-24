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
    { label: 'Dashboard', path: '/customer', icon: <SpaceDashboardOutlinedIcon /> },
    { label: 'Savings Account', path: '/customer/savings-account', icon: <HowToRegOutlinedIcon /> },
    { label: 'Loan Account', path: '/customer/loan-account', icon: <AccountBalanceOutlinedIcon /> },
    { label: 'Transaction', path: '/customer/transaction-history', icon: <FolderOffOutlinedIcon /> },
    // Audit Logs deliberately omitted — no viewer built in this phase (Section 5.6)
    { label: 'Settings', path: '/customer/settings', icon: <SettingsOutlinedIcon /> },

];

const Sidebar = ({ collapsed, onToggle, onLogout }) => {
    const location = useLocation();

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH,
                flexShrink: 0,

                "& .MuiDrawer-paper": {
                    width: collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH,
                    boxSizing: "border-box",

                    background: "#FFFFFF",
                    color: "#1F2937",

                    borderRight: "1px solid #EEF2F7",
                    boxShadow: "4px 0 20px rgba(15,23,42,.04)",

                    transition: "width .3s ease",

                    overflowX: "hidden",
                    overflowY: "auto",

                    scrollbarWidth: "none",

                    "&::-webkit-scrollbar": {
                        display: "none"
                    }
                }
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

            <Divider />


            <Box sx={{
                display: "flex",
                flexDirection: "column",
                height: "100%"
            }}>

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
                                            ? "#FFFFFF"
                                            : "#667085",

                                        background: active
                                            ? "linear-gradient(90deg, #6B2CF6 0%, #7A46F8 45%, #8A63FA 100%)"
                                            : "transparent",

                                        boxShadow: active
                                            ? "0 8px 20px rgba(107, 44, 246, 0.28)"
                                            : "none",

                                        transition: "all .25s ease",

                                        "&:hover": {
                                            background: active
                                                ? "linear-gradient(90deg, #6230ED 0%, #7344F5 45%, #8761FA 100%)"
                                                : "#F5F3FF",

                                            transform: active ? "translateY(-1px)" : "none",
                                        },
                                    }}
                                >
                                    <ListItemIcon
                                        sx={{
                                            color: active ? "#FFF" : "#8B8FA8",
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
            </Box>
        </Drawer>
    )
}

export default Sidebar
export { EXPANDED_WIDTH, COLLAPSED_WIDTH };