import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Navigation from "./components/navigation/Navigation";
import { ThemeProvider } from "@emotion/react";
import { themeDark, themeLight } from "./theme/theme";
import UserLogin from "./pages/auth/UserLogin";
import UserRegister from "./pages/auth/UserRegister";
import ResetPassword from "./pages/auth/ResetPassword";
import { useState } from "react";
import { CssBaseline } from "@mui/material";
import Dashboard from "./pages/Dashboard";
import Invoice from "./pages/Invoice/Invoice";
import InvoiceDetails from "./pages/Invoice/InvoiceDetails";
import InvoiceWorkflow from "./pages/Workflow/InvoiceWorkflow";
import InvoiceType from "./pages/Workflow/InvoiceType";
import AddEditInvoice from "./pages/Invoice/AddEditInvoice";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ServiceProviderDashboard from "./pages/service-provider/ServiceProviderDashboard";
import ServiceProviderProfile from "./pages/service-provider/ServiceProviderProfile";
import InternalUserDashboard from "./pages/internal-user/InternalUserDashboard";
import InternalUserProfile from "./pages/internal-user/InternalUserProfile";
import Notifications from "./pages/notifications/Notifications";
import ReportsDashboard from "./pages/reports/ReportsDashboard";

function App() {
  const [userTheme, setUserTheme] = useState(true);

  return (
    <ThemeProvider theme={userTheme ? themeLight : themeDark}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <Navigation userTheme={userTheme} setUserTheme={setUserTheme} />
            }
          >
            {/* General Dashboard */}
            <Route path="/" element={<Dashboard />} />
            {/* Admin routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/service-providers" element={<div>Service Providers Management</div>} />
            <Route path="/admin/internal-users" element={<div>Internal Users Management</div>} />
            {/* Service Provider routes */}
            <Route path="/service-provider/dashboard" element={<ServiceProviderDashboard />} />
            <Route path="/service-provider/profile" element={<ServiceProviderProfile />} />
            {/* Internal User routes */}
            <Route path="/internal-user/dashboard" element={<InternalUserDashboard />} />
            <Route path="/internal-user/profile" element={<InternalUserProfile />} />
            {/* Invoice and workflow */}
            <Route path="/invoices" element={<Invoice />} />
            <Route path="/invoice/:id" element={<InvoiceDetails />} />
            <Route path="/workflow" element={<InvoiceWorkflow />} />
            <Route path="/invoiceWorkflow" element={<InvoiceType />} />
            <Route path="/addInvoice" element={<AddEditInvoice />} />
            {/* Notifications and Reports */}
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/reports" element={<ReportsDashboard />} />
          </Route>

          <Route path="/login" element={<UserLogin />} />
          <Route path="/register" element={<UserRegister />} />
          <Route path="resetPassword" element={<ResetPassword />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
