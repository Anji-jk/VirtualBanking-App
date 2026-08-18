import React , {useState} from 'react'
import { Outlet, useNavigate } from 'react-router-dom';
import { Box, Toolbar } from '@mui/material';
import Topbar from './Topbar';
import Sidebar, {EXPANDED_WIDTH, COLLAPSED_WIDTH} from './Sidebar';

import { useAuth } from '@/hooks/useAuth';

const ManagerLayout = () => {
    const [collapsed, setCollapsed] = useState(false);

    const navigate = useNavigate();
    const {user, logout} = useAuth();

    const managerName = user?.name;
    const managerRole = user?.role;

    const handleLogout = () =>{
        logout();
        navigate('/manager/login');
    };

    const handleToogleSidebar = () =>{
        setCollapsed((prev) => !prev);
    }

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'grey.50' }}>
            <Sidebar onLogout={handleLogout} collapsed={collapsed} onToggle={handleToogleSidebar} />
 
            <Topbar
                managerName={managerName}
                managerRole={managerRole}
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

export default ManagerLayout