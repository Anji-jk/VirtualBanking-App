import React, { createContext, useState, useEffect } from 'react'
import { getCurrentUser, refreshAccessToken } from '@/api/auth.api'

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    // Starts true — we don't yet know if there's a valid session or not,
    // and ProtectedRoute must NOT redirect to login until this resolves.
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        console.log("User changed:", user);
    }, [user]);

    useEffect(() => {
        async function rehydrateSession() {
            try {
                // Attempt 1: is the access token still valid right now?
                const res = await getCurrentUser();
                setUser(res.data);
            } catch (err) {
                setUser(null); //as currently it will only get access token
                // Access token expired/missing — try the refresh token
                // (also an httpOnly cookie, sent automatically) before
                // giving up entirely.
                // try {
                //     await refreshAccessToken(); // issues a new access token cookie
                //     const res = await getCurrentUser(); // retry now that it's fresh
                //     setUser(res.data);
                // } catch (refreshErr) {
                //     // Refresh token also invalid/expired/revoked — genuinely logged out.
                //     setUser(null);
                // }
            } finally {
                setIsLoading(false);
            }
        }

        rehydrateSession();
    }, []); // runs once, on app mount

    const login = (userData) => setUser(userData);
    const logout = () => setUser(null);

    const value = {
        user,
        role: user?.role ?? null,
        isAuthenticated: Boolean(user),
        isLoading,
        login,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}