import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

const ProtectedRoute = ({ role, children }) => {
    const { isAuthenticated, role: currentRole, isLoading } = useAuth();
    const location = useLocation();


    if (isLoading) {
        return null;
    }

    if (!isAuthenticated) {

        const loginPath = role == 'manager' ? '/manager/login' : '/login'
        return <Navigate to={loginPath} replace state={{ from: location }} />;

    }

    if (role && currentRole !== role) {
        return <Navigate to="/" replace />;
    }

    return children ? children : <Outlet />;
};

export default ProtectedRoute
