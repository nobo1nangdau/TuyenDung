import React, { useEffect, useState } from "react";
import { get } from "../helpers/api";
import { useNavigate } from "react-router-dom";
// Import SCSS mới cho trang danh sách
import "../styles/assets/scss/_job-list-page.scss"; 

const JobListPage = () => {
  const [jobs, setJobs] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const jobsData = await get("jobs");
        const activeJobs = jobsData.filter((job) => job.status === true);
        setJobs(activeJobs);

        const companiesData = await get("companies");
        setCompanies(companiesData);
      } catch (err) {
        console.error("Lỗi load jobs hoặc companies:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getCompanyInfo = (idCompany) => {
    const company = companies.find((c) => c.id === idCompany);
    return company || { companyName: "Không rõ", logo: "placeholder.png" };
  };

  if (loading) {
    return (
      <div className="job-list__loading">
        <p>Đang tải danh sách công việc...</p>
      </div>
    );
  }

  return (
    <div className="job-list-page">
      
      {/* 1. Banner/Hero Section */}
      <div className="job-list-page__hero">
        <div className="job-list-page__container">
          <h1 className="job-list-page__title">
            Khám phá công việc IT Hấp dẫn
          </h1>
          <p className="job-list-page__subtitle">
            Cập nhật những cơ hội nghề nghiệp mới nhất từ các công ty công nghệ hàng đầu.
          </p>
        </div>
      </div>
      
      {/* 2. Main Content */}
      <div className="job-list-page__container job-list-page__main-content">
        {jobs.length === 0 ? (
          <p className="job-list-page__empty">
            Hiện chưa có công việc nào đang hoạt động.
          </p>
        ) : (
          <div className="job-list-page__grid">
            {jobs.map((job) => {
              const companyInfo = getCompanyInfo(job.idCompany);
              return (
                <div
                  key={job.id}
                  className="job-card"
                  onClick={() => navigate(`/job/${job.id}`)}
                >
                  <div className="job-card__header">
                    <img
                      src={companyInfo.logo || "placeholder.png"}
                      alt={companyInfo.companyName}
                      className="job-card__logo"
                    />
                    <div className="job-card__titles">
                      <h2 className="job-card__title">{job.name}</h2>
                      <p className="job-card__company-name">{companyInfo.companyName}</p>
                    </div>
                  </div>

                  <div className="job-card__info-bar">
                    <span className="job-card__info-item job-card__info-item--salary">
                      <i className="fas fa-dollar-sign"></i> {job.salary}
                    </span>
                    <span className="job-card__info-item job-card__info-item--city">
                      <i className="fas fa-map-marker-alt"></i> 
                      {Array.isArray(job.city) ? job.city[0] : job.city}
                      {job.city.length > 1 && ` (+${job.city.length - 1})`}
                    </span>
                  </div>

                  <div className="job-card__tags">
                    {job.tags?.slice(0, 4).map((tag, index) => (
                      <span key={index} className="job-card__tag">
                        {tag}
                      </span>
                    ))}
                    {job.tags.length > 4 && (
                        <span className="job-card__tag job-card__tag--more">
                            +{job.tags.length - 4}
                        </span>
                    )}
                  </div>
                  
                  <div className="job-card__footer">
                    <span className="job-card__date">
                      Đăng: {job.createAt ? new Date(job.createAt).toLocaleDateString("vi-VN") : "N/A"}
                    </span>
                    <button className="job-card__apply-btn">Xem chi tiết</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobListPage;