import { Suspense, lazy } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "@/theme/theme";
import PublicLayout from "@/components/layout/PublicLayout";
import HomePage from "@/pages/HomePage";
import RegisterPage from "@/pages/auth/RegisterPage";
import LoginPage from "@/pages/auth/LoginPage";
import NotFoundPage from "@/pages/NotFoundPage";
import ToastProvider from "@/components/common/ToastProvider";

import ProtectedRoute from "@/routes/ProtectedRoute";

import ManagerLayout from "@/components/layout/manager/ManagerLayout";
import ManagerDashboardPage from "@/pages/admin/ManagerDashboard";
import RegistrationQueue from "@/pages/admin/RegistrationQueue";

// Lazy-loaded — kept out of the main customer-facing bundle.
const ManagerLoginPage = lazy(() => import('@/pages/admin/ManagerLoginPage'));

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ToastProvider/>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              {/* <Route path="*" element={<NotFoundPage />} /> */}
            </Route>

            <Route path="/manager/login" element={
              <Suspense fallback={null}><ManagerLoginPage /></Suspense>
            }></Route>

            <Route
              path="/manager"
              element={
                <ProtectedRoute role="manager">
                  <ManagerLayout />
                </ProtectedRoute>
              }
              // element={<ManagerLayout/>}
            >
              <Route index element={<ManagerDashboardPage />} />
              <Route path="registration-queue" element={<RegistrationQueue/>}/>
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
