import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { get } from "../helpers/api";
import "../styles/assets/scss/_job-search.scss"; // Import SCSS mới

const JobSearchPage = () => {
  const [jobs, setJobs] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const query = new URLSearchParams(location.search);
  const searchCity = query.get("city") || "";
  const searchKeyword = query.get("keyword") || "";
  const searchTag = query.get("tag") || "";

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [jobsData, companiesData] = await Promise.all([
          get("jobs"),
          get("companies"),
        ]);
        setJobs(jobsData);
        setCompanies(companiesData);
      } catch (err) {
        console.error("Lỗi fetch data tìm kiếm:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    // Hàm này nên chạy mỗi khi jobs hoặc params thay đổi
    const keywordLower = searchKeyword.toLowerCase();
    const cityLower = searchCity.toLowerCase();
    const tagLower = searchTag.toLowerCase();

    const filtered = jobs.filter((job) => {
      if (!job || job.status !== true) return false;

      const jobName = (job.name || "").toLowerCase();
      const jobCity = Array.isArray(job.city)
        ? job.city.map((c) => (c || "").toLowerCase())
        : [];
      const jobTags = Array.isArray(job.tags)
        ? job.tags.map((t) => (t || "").toLowerCase())
        : [];

      // 1. Lọc theo Từ khóa (Tên công việc HOẶC Tags)
      const matchKeyword = keywordLower
        ? jobName.includes(keywordLower) ||
          jobTags.some((tag) => tag.includes(keywordLower))
        : true;

      // 2. Lọc theo Thành phố
      const matchCity = cityLower
        ? jobCity.includes(cityLower)
        : true;

      // 3. Lọc theo Tag
      const matchTag = tagLower
        ? jobTags.includes(tagLower)
        : true;

      return matchKeyword && matchCity && matchTag;
    });

    setFilteredJobs(filtered);
  }, [jobs, searchCity, searchKeyword, searchTag]);

  const handleViewJob = (id) => {
    navigate(`/job/${id}`);
  };
  
  const getCompanyInfo = (idCompany) => {
    const company = companies.find((c) => c.id === idCompany);
    return company || { companyName: "Không rõ", logo: "placeholder.png" };
  };

  if (loading) {
    return (
        <div className="job-search__loading">
            <p>Đang tìm kiếm công việc...</p>
        </div>
    );
  }

  // Tiêu đề hiển thị
  const titleText = (searchKeyword || searchTag)
    ? `${searchCity ? ` tại ${searchCity}` : ''} cho "${searchKeyword || searchTag}"`
    : `${searchCity ? ` tại ${searchCity}` : ''} - Tất cả kết quả`;

  return (
    <div className="job-search-page">
      <div className="job-search-page__container">
        
        <h1 className="job-search-page__title">
          Kết quả tìm kiếm ({filteredJobs.length})
          <span className="job-search-page__query">
            {titleText}
          </span>
        </h1>
        
        {filteredJobs.length === 0 ? (
          <div className="job-search-page__empty-state">
            <i className="fas fa-frown"></i>
            <p>Rất tiếc, không tìm thấy việc làm nào phù hợp với yêu cầu của bạn.</p>
            <p>Vui lòng thử từ khóa chung hơn hoặc thành phố khác.</p>
          </div>
        ) : (
          <div className="job-search-page__grid">
            {filteredJobs.map((job) => {
              const companyInfo = getCompanyInfo(job.idCompany);
              
              return (
                <div
                  key={job.id}
                  className="job-card" // Sử dụng lại style job-card
                  onClick={() => handleViewJob(job.id)}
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

export default JobSearchPage;