// src/pages/admin/RegisterPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { get, post } from "../../helpers/api";
import "../../styles/assets/scss/Admin.scss";
import "../../styles/assets/scss/Register.scss";
import AdminHeader from "../../components/Header/AdminHeader";
import AdminFooter from "../../components/Footer/AdminFooter";
import { useToast } from "../../components/Alert/ToastContext"; // ← import toast

const RegisterPage = () => {
  const navigate = useNavigate();
  const { showToast } = useToast(); // ← sử dụng toast

  const [form, setForm] = useState({
    companyName: "",
    phone: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.companyName || !form.phone || !form.email || !form.password) {
      showToast("Vui lòng nhập đầy đủ thông tin!", "warning");
      return;
    }

    setLoading(true);
    try {
      const companies = await get("companies");
      const existed = companies.find((c) => c.email === form.email);
      if (existed) {
        showToast("Email này đã được đăng ký!", "error");
        setLoading(false);
        return;
      }

      const newCompany = {
        id: Date.now(),
        companyName: form.companyName,
        phone: form.phone,
        email: form.email,
        password: form.password,
        token: Math.random().toString(36).substring(2),
        address: "",
        workingTime: "",
        website: "",
        quantityPeople: 0,
        description: "",
        detail: "",
      };

      await post("companies", newCompany);
      showToast("Đăng ký thành công!", "success");
      navigate("/admin/login");
    } catch (err) {
      console.error(err);
      showToast("Có lỗi khi đăng ký!", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <AdminHeader />

      <div className="auth">
        <div className="auth__box">
          <h2 className="auth__title">Đăng ký nhà tuyển dụng</h2>

          <form onSubmit={handleSubmit} className="auth__form">
            <label>Tên công ty</label>
            <input
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              placeholder="Nhập tên công ty"
              required
            />

            <label>Số điện thoại</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Nhập số điện thoại"
              required
            />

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
              {loading ? "Đang đăng ký..." : "Đăng ký"}
            </button>

            <p className="auth__text">
              Đã có tài khoản?{" "}
              <span
                className="auth__link"
                onClick={() => navigate("/admin/login")}
              >
                Đăng nhập
              </span>
            </p>
          </form>
        </div>
      </div>

      <AdminFooter />
    </div>
  );
};

export default RegisterPage;
