import { Suspense, lazy } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "@/theme/theme";
import PublicLayout from "@/components/layout/PublicLayout";
import HomePage from "@/pages/HomePage";
import RegisterPage from "@/pages/auth/RegisterPage";
import LoginPage from "@/pages/auth/LoginPage";
import NotFoundPage from "@/pages/NotFoundPage";

// Lazy-loaded — kept out of the main customer-facing bundle.
const ManagerLoginPage = lazy(() => import('@/pages/admin/ManagerLoginPage'));

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />}/>
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route path="/manager/login" element={
            <Suspense fallback={null}><ManagerLoginPage/></Suspense>
          }></Route>


        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
