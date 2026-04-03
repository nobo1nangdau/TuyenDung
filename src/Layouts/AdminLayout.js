import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../../src/styles/assets/scss/_adminLayout.scss";

const AdminLayout = ({ children }) => {
  const location = useLocation();

  return (
    <div className="admin">
      {/* Sidebar */}
      <aside className="admin__sidebar">
        <div className="admin__logo">
          <h2>TechJobs</h2>
        </div>

        <nav className="admin__nav">
          <Link
            to="/admin/dashboard"
            className={`admin__link ${
              location.pathname.includes("/dashboard") ? "admin__link--active" : ""
            }`}
          >
            📊 Tổng quan
          </Link>

          <Link
            to="/admin/company-setting"
            className={`admin__link ${
              location.pathname.includes("/company-setting") ? "admin__link--active" : ""
            }`}
          >
            🏢 Cấu hình công ty
          </Link>

          <Link
            to="/admin/job-manage"
            className={`admin__link ${
              location.pathname.includes("/job-manage") ? "admin__link--active" : ""
            }`}
          >
            💼 Quản lý Job
          </Link>

          <Link
            to="/admin/cv-manage"
            className={`admin__link ${
              location.pathname.includes("/cv-manage") ? "admin__link--active" : ""
            }`}
          >
            📄 Quản lý CV
          </Link>

          {/* ⭐ Mục TIN NHẮN mới thêm */}
          <Link
            to="/admin/messages"
            className={`admin__link ${
              location.pathname.includes("/messages") ? "admin__link--active" : ""
            }`}
          >
            💬 Tin nhắn
          </Link>

          <Link to="/admin/login" className="admin__link admin__link--logout">
            🚪 Đăng xuất
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <div className="admin__main">
        <header className="admin__header">
          <h3 className="admin__header-title">Trang quản trị</h3>
        </header>

        <main className="admin__content">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
