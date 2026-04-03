import React, { useEffect, useState } from "react";
import { get } from "../../helpers/api";
import "../../styles/assets/scss/_dashboard.scss";
import { useNavigate } from "react-router-dom";

const DashboardPage = () => {
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [cvList, setCvList] = useState([]);
  const [loading, setLoading] = useState(true);

  const companyId = Number(localStorage.getItem("companyId"));

  useEffect(() => {
    if (!companyId) {
      navigate("/admin/login");
      return;
    }

    const fetchData = async () => {
      try {
        const [companies, jobsData, cvData] = await Promise.all([
          get("companies"),
          get("jobs"),
          get("cv"),
        ]);

        const currentCompany = companies.find((c) => c.id === companyId);
        setCompany(currentCompany);

        const myJobs = jobsData.filter((j) => j.idCompany === companyId);
        setJobs(myJobs);

        const myCVs = cvData.filter((cv) => cv.idCompany === companyId);
        setCvList(myCVs);
      } catch (err) {
        console.error("Lỗi khi tải dữ liệu Dashboard:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [companyId, navigate]);

  const totalJobs = jobs.length;
  const activeJobs = jobs.filter((j) => j.status === true).length;
  const inactiveJobs = totalJobs - activeJobs;

  const totalCV = cvList.length;
  const readCV = cvList.filter((cv) => cv.statusRead).length;
  const unreadCV = totalCV - readCV;

  if (loading) {
      return <div className="dashboard-loading">Đang tải dữ liệu Dashboard...</div>;
  }
  
  if (!company) {
      return <div className="dashboard-error">Không tìm thấy dữ liệu công ty hoặc lỗi kết nối.</div>;
  }

  return (
    <div className="dashboard">
      <h1 className="dashboard__title">Tổng quan công ty</h1>

      {/* Thông tin công ty */}
      <div className="dashboard__section dashboard__company">
        <h2 className="dashboard__subtitle">Thông tin công ty</h2>
        
        {/* Logo và Tên */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
            {/* Sử dụng company.logo cho phần này */}
            <img
                src={company.logo || 'placeholder-logo.png'} // Thêm fallback logo nếu cần
                alt={company.companyName}
                className="job-detail-user__company-logo" // Giữ nguyên class cũ để tái sử dụng style
            />
            <h3 style={{ margin: 0, fontSize: '1.8rem' }}>
                {company.companyName}
            </h3>
        </div>
        
        <ul className="dashboard__company__info">
            <li>
                <i className="fas fa-envelope"></i>
                <strong>Email:</strong> {company.email}
            </li>
            <li>
                <i className="fas fa-phone"></i>
                <strong>Điện thoại:</strong> {company.phone}
            </li>
            <li>
                <i className="fas fa-map-marker-alt"></i>
                <strong>Địa chỉ:</strong> {company.address}
            </li>
            <li>
                <i className="fas fa-globe"></i>
                <strong>Website:</strong> {company.website}
            </li>
            <li>
                <i className="fas fa-users"></i>
                <strong>Số lượng nhân sự:</strong> {company.quantityPeople}
            </li>
            <li>
                <i className="fas fa-clock"></i>
                <strong>Thời gian làm việc:</strong> {company.workingTime || "N/A"}
            </li>
        </ul>
      </div>

      {/* Thống kê job */}
      <div className="dashboard__section">
        <h2 className="dashboard__subtitle">Thống kê công việc</h2>
        <div className="dashboard__cards">
          <div className="dashboard__card">
            <p className="dashboard__number">{totalJobs}</p>
            <p className="dashboard__label">Tổng số job</p>
          </div>
          <div className="dashboard__card dashboard__card--success">
            <p className="dashboard__number">{activeJobs}</p>
            <p className="dashboard__label">Job đang bật</p>
          </div>
          <div className="dashboard__card dashboard__card--danger">
            <p className="dashboard__number">{inactiveJobs}</p>
            <p className="dashboard__label">Job đang tắt</p>
          </div>
        </div>
      </div>

      {/* Thống kê CV */}
      <div className="dashboard__section">
        <h2 className="dashboard__subtitle">Thống kê CV</h2>
        <div className="dashboard__cards">
          <div className="dashboard__card">
            <p className="dashboard__number">{totalCV}</p>
            <p className="dashboard__label">Tổng CV</p>
          </div>
          <div className="dashboard__card dashboard__card--success">
            <p className="dashboard__number">{readCV}</p>
            <p className="dashboard__label">CV đã đọc</p>
          </div>
          <div className="dashboard__card dashboard__card--warning">
            <p className="dashboard__number">{unreadCV}</p>
            <p className="dashboard__label">CV chưa đọc</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;