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
import CustomerManagement from "@/pages/admin/CustomerManagement/CustomerManagement";
import CustomerInformation from "@/pages/admin/CustomerProfile/CustomerInformation";
import CustomerAccount from "@/pages/admin/CustomerAccounts/CustomerAccount";
import AccountTransaction from "./pages/admin/CustomerAccTransaction/AccountTransaction";


import CustomerLayout from "@/components/layout/customer/CustomerLayout";
import CustomerDashboard from "@/pages/customer/CustomerDashboard";




// Lazy-loaded — kept out of the main customer-facing bundle.
const ManagerLoginPage = lazy(() => import('@/pages/admin/ManagerLoginPage'));




function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ToastProvider />
      <BrowserRouter>
        <AuthProvider>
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
            >
              <Route index element={<ManagerDashboardPage />} />
              <Route path="registration-queue" element={<RegistrationQueue />} />
              <Route path="customers" element={<CustomerManagement />} />
              <Route path="customers/:customerId" element={<CustomerInformation />} />
              <Route path="customers/:customerId/accounts" element={<CustomerAccount />}
              />
              <Route path="customers/:customerId/accounts/:accountNumber" element={<AccountTransaction />}
              />
            </Route>

            <Route path="/customer" element={
              // <CustomerLayout/>
              <ProtectedRoute><CustomerLayout /></ProtectedRoute>
            }>
              <Route index element={<CustomerDashboard />} />

            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
