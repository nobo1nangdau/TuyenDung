import React, { useEffect, useState } from "react";
import { get } from "../helpers/api";
import { useNavigate } from "react-router-dom";
import "../styles/assets/scss/_company-list.scss";

const CompanyListPage = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCompanies = async () => {
      setLoading(true);
      try {
        const data = await get("companies");
        setCompanies(data);
      } catch (err) {
        console.error("Lỗi khi load danh sách công ty:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCompanies();
  }, []);

  const handleViewCompany = (id) => {
    navigate(`/company/${id}`);
  };

  if (loading) {
    return (
      <div className="company-list-page__loading">
        <p>Đang tải danh sách công ty...</p>
      </div>
    );
  }

  return (
    <div className="company-list-page">
      <div className="company-list-page__container">
        <h1 className="company-list-page__title">
          Danh sách Công ty Công nghệ Hàng đầu ({companies.length})
        </h1>

        {companies.length === 0 ? (
          <p className="company-list-page__empty">
            Hiện chưa có công ty nào được đăng ký.
          </p>
        ) : (
          <div className="company-list-page__list">
            {companies.map((c) => (
              <div
                key={c.id}
                className="company-row-item"
                onClick={() => handleViewCompany(c.id)}
              >
                <div className="company-row-item__logo-info">
                  {/* Logo */}
                  {c.logo ? (
                    <img
                      src={c.logo}
                      alt={c.companyName}
                      className="company-row-item__logo"
                    />
                  ) : (
                    <div className="company-row-item__logo-placeholder">
                      {c.companyName.charAt(0)}
                    </div>
                  )}

                  {/* Tên và Mô tả ngắn */}
                  <div className="company-row-item__text-content">
                    <h3 className="company-row-item__name">{c.companyName}</h3>
                    <p className="company-row-item__description">
                      {c.description ||
                        "Công ty công nghệ đang phát triển mạnh mẽ..."}
                    </p>

                    {/* Tags thông tin nhanh */}
                    <div className="company-row-item__tags">
                      <span className="company-row-item__tag company-row-item__tag--people">
                        <i className="fas fa-users"></i>{" "}
                        {c.quantityPeople || "N/A"} nhân sự
                      </span>
                      <span className="company-row-item__tag company-row-item__tag--address">
                        <i className="fas fa-map-marker-alt"></i>{" "}
                        {c.address || "Đang cập nhật"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Khu vực hành động/thống kê */}
                <div className="company-row-item__actions">

                  <button className="company-row-item__btn-view">
                    Xem chi tiết
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyListPage;
