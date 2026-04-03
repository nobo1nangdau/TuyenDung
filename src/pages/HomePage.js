import React, { useEffect, useState } from "react";
import { get } from "../helpers/api";
import { useNavigate } from "react-router-dom";
import "../styles/assets/scss/_home.scss";

const HomePage = () => {
  const [cities, setCities] = useState([]);
  const [tags, setTags] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [searchCity, setSearchCity] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [showAllTags, setShowAllTags] = useState(false);
  const [showAllCompanies, setShowAllCompanies] = useState(false);
  
  const navigate = useNavigate();
  
  const TAG_LIMIT = 15;
  const COMPANY_LIMIT = 8;

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Giả định các endpoint này trả về dữ liệu cần thiết
        const [citiesData, tagsData, companiesData] = await Promise.all([
          get("city"),
          get("tags"),
          get("companies"),
        ]);
        setCities(citiesData);
        setTags(tagsData);
        setCompanies(companiesData);
      } catch (error) {
        console.error("Lỗi khi fetch data trang chủ:", error);
      }
    };
    fetchData();
  }, []);

  const handleSearch = () => {
    navigate(`/jobs?city=${searchCity}&keyword=${searchKeyword}`);
  };

  const handleTagClick = (tagValue) => {
    navigate(`/jobs?tag=${tagValue}`);
  };

  const handleCompanyClick = (companyId) => {
    // Giả định có trang chi tiết công ty
    navigate(`/company/${companyId}`); 
  };
  
  const displayedTags = showAllTags ? tags : tags.slice(0, TAG_LIMIT);
  const displayedCompanies = showAllCompanies ? companies : companies.slice(0, COMPANY_LIMIT);


  return (
    <div className="home">
      {/* Hero Section */}
      <div className="home__hero">
        <div className="home__container">
          <h1 className="home__title">
            Tìm kiếm cơ hội <span className="text-highlight">việc làm IT</span> mơ ước
          </h1>
          <p className="home__subtitle">
            Hàng ngàn công việc lập trình mới nhất từ các công ty hàng đầu.
          </p>
        </div>
      </div>

      {/* Thanh tìm kiếm */}
      <div className="home__search-bar">
        <select
          className="home__select-city"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
        >
          <option value="">Chọn thành phố</option>
          {cities.map((c) => (
            <option key={c.key} value={c.value}>
              {c.value}
            </option>
          ))}
        </select>

        <input
          className="home__input-keyword"
          type="text"
          placeholder="Nhập từ khóa (ReactJS, Backend, Senior...)"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
        />

        <button className="home__search-button" onClick={handleSearch}>
          <i className="fas fa-search"></i> Tìm việc
        </button>
      </div>

      {/* Tags Section */}
      <section className="home__tags-section">
        <div className="home__container">
          <h2 className="home__section-heading">Kỹ năng phổ biến</h2>
          <div className="home__tags-list">
            {displayedTags.map((tag) => (
              <span
                key={tag.key}
                className="home__tag"
                onClick={() => handleTagClick(tag.value)}
              >
                {tag.value}
              </span>
            ))}
          </div>
          
          {/* Nút Toggle cho Tags */}
          {tags.length > TAG_LIMIT && (
            <button
              className="home__toggle-btn"
              onClick={() => setShowAllTags(!showAllTags)}
            >
              {showAllTags ? "« Thu gọn" : "Xem tất cả »"}
            </button>
          )}
        </div>
      </section>

      {/* Companies Section */}
      <section className="home__companies-section home__section--bg">
        <div className="home__container">
          <h2 className="home__section-heading">Công ty nổi bật</h2>
          <div className="home__companies-list">
            {displayedCompanies.map((c) => (
              <div
                key={c.id}
                className="home__company-card"
                onClick={() => handleCompanyClick(c.id)}
              >
                <div className="home__company-header">
                  {c.logo ? (
                    <img
                      src={c.logo}
                      alt={c.companyName}
                      className="home__company-logo"
                    />
                  ) : (
                    <div className="home__company-logo-placeholder">Logo</div>
                  )}
                  <h3 className="home__company-name">{c.companyName}</h3>
                </div>
                <p className="home__company-description">
                  {c.description || "Công ty công nghệ hàng đầu."}
                </p>
                <span className="home__company-job-count">
                  {/* Dùng Math.random chỉ là placeholder cho số lượng công việc */}
                  {Math.floor(Math.random() * 20) + 1} việc làm đang tuyển
                </span>
              </div>
            ))}
          </div>
          
          {/* Nút Toggle cho Companies */}
          {companies.length > COMPANY_LIMIT && (
            <button
              className="home__toggle-btn"
              onClick={() => setShowAllCompanies(!showAllCompanies)}
            >
              {showAllCompanies ? "« Thu gọn" : "Xem tất cả công ty »"}
            </button>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;