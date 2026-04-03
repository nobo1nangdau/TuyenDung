// src/pages/admin/LoginPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { get } from "../../helpers/api";
import "../../styles/assets/scss/Admin.scss";
import "../../styles/assets/scss/Login.scss";
import AdminHeader from "../../components/Header/AdminHeader";
import AdminFooter from "../../components/Footer/AdminFooter";

import { useToast } from "../../components/Alert/ToastContext"; // ⭐ THÊM

const LoginPage = () => {
  const navigate = useNavigate();
  const { showToast } = useToast(); // ⭐ THÊM

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      showToast("Vui lòng nhập đầy đủ thông tin!", "warning"); // ⭐
      return;
    }

    setLoading(true);
    try {
      const companies = await get("companies");
      const account = companies.find(
        (c) => c.email === form.email && c.password === form.password
      );

      if (!account) {
        showToast("Sai email hoặc mật khẩu!", "error"); // ⭐
        setLoading(false);
        return;
      }

      localStorage.setItem("companyId", account.id);
      localStorage.setItem("token", account.token || "dummy-token");

      showToast("Đăng nhập thành công!", "success"); // ⭐
      navigate("/admin/dashboard");
    } catch (err) {
      console.error(err);
      showToast("Đăng nhập thất bại!", "error"); // ⭐
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <AdminHeader />

      <div className="auth">
        <div className="auth__box">
          <h2 className="auth__title">Đăng nhập nhà tuyển dụng</h2>

          <form onSubmit={handleSubmit} className="auth__form">
            <label>Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Nhập email"
              required
            />

            <label>Mật khẩu</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Nhập mật khẩu"
              required
            />

            <button type="submit" className="auth__btn" disabled={loading}>
              {loading ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>

            <p className="auth__text">
              Chưa có tài khoản?{" "}
              <span
                className="auth__link"
                onClick={() => navigate("/admin/register")}
              >
                Đăng ký
              </span>
            </p>
          </form>
        </div>
      </div>

      <AdminFooter />
    </div>
  );
};

export default LoginPage;
