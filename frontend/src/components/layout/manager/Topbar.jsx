import React, { useState } from 'react'
import { AppBar, Toolbar, IconButton, Badge, Avatar, Box, Typography, Menu, MenuItem, Divider } from '@mui/material'
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined'
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined'
import { EXPANDED_WIDTH } from './Sidebar'


const Topbar = ({ managerName, managerRole, notificationCount = 0, onLogout, onMenuToggle }) => {
    const [anchorEl, setAnchorEl] = useState(null);
    const menuOpen = Boolean(anchorEl);

    return (
        <AppBar
            position="fixed"
            elevation={0}
            sx={{
                width: { md: '100%' },
                ml: { md: `${EXPANDED_WIDTH}px` },
                bgcolor: 'background.paper',
                color: 'text.primary',
                borderBottom: '1px solid',
                borderColor: 'divider',
            }}
        >
            <Toolbar sx={{ justifyContent: 'space-between' }}>
                {/* Hamburger — for a future collapsible/mobile Sidebar; not wired to
                    anything yet since Sidebar is currently variant="permanent" */}
                <IconButton onClick={onMenuToggle} sx={{ display: { md: 'none' } }}>
                    <MenuOutlinedIcon />
                </IconButton>

                <Box sx={{ flexGrow: 1 }} />

                <IconButton>
                    <Badge badgeContent={notificationCount} color="error">
                        <NotificationsNoneOutlinedIcon />
                    </Badge>
                </IconButton>

                <Box
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                    sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 2, cursor: 'pointer' }}
                >
                    <Avatar sx={{ width: 36, height: 36 }}>{managerName?.[0]}</Avatar>
                    <Box sx={{ textAlign: 'left', display: { xs: 'none', sm: 'block' } }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                            {managerName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {managerRole}
                        </Typography>
                    </Box>
                    <KeyboardArrowDownIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                </Box>

                <Menu anchorEl={anchorEl} open={menuOpen} onClose={() => setAnchorEl(null)}>
                    <MenuItem disabled sx={{ opacity: '1 !important' }}>
                        <Box>
                            <Typography variant="body2" fontWeight={600}>{managerName}</Typography>
                            <Typography variant="caption" color="text.secondary">{managerRole}</Typography>
                        </Box>
                    </MenuItem>
                    <Divider />
                    <MenuItem onClick={onLogout}>
                        <LogoutOutlinedIcon fontSize="small" sx={{ mr: 1.5 }} />
                        Logout
                    </MenuItem>
                </Menu>
            </Toolbar>
        </AppBar>
    )
}

export default Topbar