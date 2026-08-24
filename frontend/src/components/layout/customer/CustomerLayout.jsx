import { useState } from "react";
import { Outlet, useNavigate } from 'react-router-dom';
import { Box, Toolbar } from '@mui/material';
import { useAuth } from "@/hooks/useAuth";

import Topbar from "./Topbar";
import Sidebar from "./Sidebar";

const CustomerLayout = () => {

    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();

    const { user, logout } = useAuth();
    console.log("user:", user);
    console.log("logout", logout);

    const customerName = user?.name;
    const customerRole = user?.role;

    const handleLogout = () => {
        logout();
        navigate('/login')
    };

    const handleToogleSidebar = () => {
        setCollapsed((prev) => !prev);
    }

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'grey.50' }}>
            <Sidebar onLogout={handleLogout} collapsed={collapsed} onToggle={handleToogleSidebar} />

            <Topbar
                customerName={customerName}
                customerRole={customerRole}
                notificationCount={3}
                onLogout={handleLogout}
            />

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    // ml: collapsed ? `${COLLAPSED_WIDTH}px` : `${EXPANDED_WIDTH}px`,
                    transition: "margin .3s ease",
                    // background: "#F6F7FB",
                    minHeight: "100vh",
                    p: 2
                }}
            >

                {/* Toolbar as spacer — pushes content below the fixed AppBar,
                    matching its exact height so nothing renders underneath it */}
                <Toolbar />
                <Outlet />
            </Box>

        </Box>
    )
}

export default CustomerLayout;