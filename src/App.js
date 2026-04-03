import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastProvider } from "./components/Alert/ToastContext";   // ⭐ THÊM DÒNG NÀY

// ===== ADMIN PAGES =====
import LoginPage from "./pages/Admin/LoginPage";
import RegisterPage from "./pages/Admin/RegisterPage";
import DashboardPage from "./pages/Admin/DashboardPage";
import CompanySettingPage from "./pages/Admin/CompanySettingPage";
import JobManagePage from "./pages/Admin/JobManagePage";
import JobDetailPage from "./pages/Admin/JobDetailPage";
import CVManagePage from "./pages/Admin/CVManagePage";
import CVDetailPage from "./pages/Admin/CVDetailPage";

// ===== USER PAGES =====
import HomePage from "./pages/HomePage";
import JobSearchPage from "./pages/JobSearchPage";
import JobListPage from "./pages/JobListPage";
import JobDetailUserPage from "./pages/JobDetailUserPage";
import CompanyListPage from "./pages/CompanyListPage";
import CompanyDetailPage from "./pages/CompanyDetailPage";

// ===== LAYOUTS =====
import MainLayout from "./Layouts/MainLayout";
import AdminLayout from "./Layouts/AdminLayout";
import AboutPage from "./pages/AboutPage";
import ScrollToTop from "./components/Scroll/ScrollToTop";

// Chat
import ChatListPage from "./pages/Admin/ChatListPage";
import ChatDetailPage from "./pages/Admin/ChatDetailPage";

function App() {
  return (
    <ToastProvider> {/* ⭐ BAO TOÀN BỘ ỨNG DỤNG  */}
      <BrowserRouter>
        <ScrollToTop />

        <Routes>
          {/* ===== ADMIN ROUTES ===== */}
          <Route path="/admin/login" element={<LoginPage />} />
          <Route path="/admin/register" element={<RegisterPage />} />

          <Route
            path="/admin/dashboard"
            element={
              <AdminLayout>
                <DashboardPage />
              </AdminLayout>
            }
          />

          <Route
            path="/admin/company-setting"
            element={
              <AdminLayout>
                <CompanySettingPage />
              </AdminLayout>
            }
          />

          <Route
            path="/admin/job-manage"
            element={
              <AdminLayout>
                <JobManagePage />
              </AdminLayout>
            }
          />

          {/* ⭐ TIN NHẮN ADMIN ⭐ */}
          <Route
            path="/admin/messages"
            element={
              <AdminLayout>
                <ChatListPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/chat/:name"
            element={
              <AdminLayout>
                <ChatDetailPage />
              </AdminLayout>
            }
          />

          <Route
            path="/admin/job/:id"
            element={
              <AdminLayout>
                <JobDetailPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/cv-manage"
            element={
              <AdminLayout>
                <CVManagePage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/cv/:id"
            element={
              <AdminLayout>
                <CVDetailPage />
              </AdminLayout>
            }
          />

          {/* ===== USER ROUTES ===== */}
          <Route
            path="/"
            element={
              <MainLayout>
                <HomePage />
              </MainLayout>
            }
          />

          <Route
            path="/joblist"
            element={
              <MainLayout>
                <JobListPage />
              </MainLayout>
            }
          />

          <Route
            path="/about"
            element={
              <MainLayout>
                <AboutPage />
              </MainLayout>
            }
          />

          <Route
            path="/joblist/:id"
            element={
              <MainLayout>
                <JobDetailUserPage />
              </MainLayout>
            }
          />

          <Route
            path="/jobs"
            element={
              <MainLayout>
                <JobSearchPage />
              </MainLayout>
            }
          />

          <Route
            path="/job/:id"
            element={
              <MainLayout>
                <JobDetailUserPage />
              </MainLayout>
            }
          />

          <Route
            path="/company"
            element={
              <MainLayout>
                <CompanyListPage />
              </MainLayout>
            }
          />

          <Route
            path="/company/:id"
            element={
              <MainLayout>
                <CompanyDetailPage />
              </MainLayout>
            }
          />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
