import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { get } from "../../helpers/api";

import "./Header.scss";

const Header = () => {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [showJobs, setShowJobs] = useState(false);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const jobsData = await get("jobs");
        setJobs(jobsData.filter((job) => job.status === true));
      } catch (err) {
        console.error(err);
      }
    };
    fetchJobs();
  }, []);

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo" onClick={() => navigate("/")}>
          <span className="header__brand">TechJobs</span>
        </div>

        <nav className="header__nav">
          <span className="header__link" onClick={() => navigate("/about")}>
            Về Chúng Tôi
          </span>
          <span className="header__link" onClick={() => navigate("/company")}>
            Danh Sách Công Ty
          </span>
          
          {/* Nút tìm việc */}
          <div
            className="header__dropdown"
            onMouseEnter={() => setShowJobs(true)}
            onMouseLeave={() => setShowJobs(false)}
          >
            <span
              className="header__link"
              onClick={() => navigate("/joblist")}
            >
              Tìm Việc
            </span>

            {showJobs && jobs.length > 0 && (
              <ul className="header__jobs-dropdown">
                {jobs.slice(0, 5).map((job) => (
                  <li
                    key={job.id}
                    onClick={() => {
                      navigate(`/joblist/${job.id}`);
                      setShowJobs(false);
                    }}
                  >
                    {job.name}
                  </li>
                ))}
                <li
                  onClick={() => navigate("/joblist")}
                  className="header__jobs-dropdown-more"
                >
                  Xem Tất Cả Công Việc »
                </li>
              </ul>
            )}
          </div>

          {/* Nút nhà tuyển dụng */}
          <button
            className="header__btn header__btn--employer"
            onClick={() => navigate("/admin/login")}
          >
            Dành cho Nhà Tuyển Dụng
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
