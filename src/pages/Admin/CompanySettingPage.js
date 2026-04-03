// src/pages/admin/CompanySettingPage.jsx
import React, { useEffect, useState } from "react";
import { get, put } from "../../helpers/api";
import "../../styles/assets/scss/_companySetting.scss";
import { useNavigate } from "react-router-dom";

const CompanySettingPage = () => {
  const [company, setCompany] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [logoFile, setLogoFile] = useState(null); // File mới upload
  const [previewLogo, setPreviewLogo] = useState(null); // Preview khi upload

  const navigate = useNavigate();
  const companyId = Number(localStorage.getItem("companyId"));

  useEffect(() => {
    if (!companyId) {
      navigate("/admin/login");
      return;
    }

    const fetchCompany = async () => {
      try {
        const data = await get(`companies/${companyId}`);
        setCompany(data);
        setPreviewLogo(data.logo || null);
      } catch (err) {
        console.error("Lỗi khi tải dữ liệu công ty:", err);
      }
    };

    fetchCompany();
  }, [companyId, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCompany((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreviewLogo(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Nếu có logo mới, bạn cần upload logo trước rồi update URL
      // Ví dụ ở đây giả định API PUT nhận cả logo dạng Base64
      const updatedData = { ...company };
      if (logoFile && previewLogo) {
        updatedData.logo = previewLogo; // hoặc upload lên server, lấy URL trả về
      }

      await put(`companies/${companyId}`, updatedData);
      alert("✅ Cập nhật thông tin thành công!");
      setIsEditing(false);
      setLogoFile(null);
    } catch (err) {
      console.error("Lỗi khi cập nhật:", err);
      alert("❌ Cập nhật thất bại!");
    }
  };

  if (!company) return <p className="loading">Đang tải thông tin công ty...</p>;

  return (
    <div className="company-setting">
      <h1 className="company-setting__title">Cấu hình thông tin công ty</h1>

      {!isEditing && (
        <button
          className="company-setting__edit-btn"
          onClick={() => setIsEditing(true)}
        >
          ✏️ Chỉnh sửa
        </button>
      )}

      <form
        className={`company-setting__form ${!isEditing ? "form-blur" : ""}`}
        onSubmit={handleSubmit}
      >
        {/* Logo */}
        <div className="company-setting__group logo-group">
          <label>Logo công ty</label>
          <div className="logo-preview-container">
            {previewLogo ? (
              <img
                src={previewLogo}
                alt="Logo"
                className="company-setting__logo"
              />
            ) : (
              <div className="company-setting__logo-placeholder">
                {company.companyName.charAt(0)}
              </div>
            )}
          </div>
          {isEditing && (
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoChange}
            />
          )}
        </div>

        {/* Các input */}
        <div className="company-setting__group">
          <label htmlFor="companyName">Tên công ty</label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={company.companyName}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>

        <div className="company-setting__group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={company.email}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>

        <div className="company-setting__group">
          <label htmlFor="phone">Số điện thoại</label>
          <input
            id="phone"
            name="phone"
            type="text"
            value={company.phone}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>

        <div className="company-setting__group">
          <label htmlFor="address">Địa chỉ</label>
          <input
            id="address"
            name="address"
            type="text"
            value={company.address}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>

        <div className="company-setting__group">
          <label htmlFor="quantityPeople">Số lượng nhân sự</label>
          <input
            id="quantityPeople"
            name="quantityPeople"
            type="number"
            value={company.quantityPeople}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>

        <div className="company-setting__group">
          <label htmlFor="workingTime">Thời gian làm việc</label>
          <input
            id="workingTime"
            name="workingTime"
            type="text"
            value={company.workingTime}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>

        <div className="company-setting__group">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            value={company.website}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>

        <div className="company-setting__group">
          <label htmlFor="description">Mô tả ngắn</label>
          <textarea
            id="description"
            name="description"
            value={company.description}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>

        <div className="company-setting__group">
          <label htmlFor="detail">Mô tả chi tiết</label>
          <textarea
            id="detail"
            name="detail"
            value={company.detail}
            onChange={handleChange}
            disabled={!isEditing}
          />
        </div>

        {isEditing && (
          <button type="submit" className="company-setting__btn">
            💾 Lưu thay đổi
          </button>
        )}
      </form>
    </div>
  );
};

export default CompanySettingPage;
