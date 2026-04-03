import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { get } from "../helpers/api";
import "../styles/assets/scss/_company-detail.scss";

import ChatButton from "../components/Chat/ChatButton";


const CompanyDetailPage = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const companyData = await get(`companies/${id}`);

        if (!companyData || !companyData.id) {
          setCompany(null); // Đánh dấu không tìm thấy
          return;
        }

        setCompany(companyData);

        const jobData = await get(`jobs`);
        const companyJobs = jobData.filter(
          (job) => job.idCompany === Number(id) && job.status === true
        );
        setJobs(companyJobs);
      } catch (err) {
        console.error("Lỗi khi tải dữ liệu:", err);
        setCompany(null); // Đánh dấu lỗi nếu có
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <p className="loading-state">Đang tải dữ liệu...</p>;
  if (!company)
    return (
      <div className="error-state">
        Không tìm thấy công ty này hoặc đã bị xóa.
      </div>
    ); // Thông báo rõ ràng hơn

  return (
    <div className="company-detail">
      {/* 1. Header Banner */}
      <div className="company-detail__header-banner">
        <div className="company-detail__container">
          <div className="company-detail__info">
            {/* Logic hiển thị Logo hoặc Placeholder */}
            {company.logo && company.logo !== "" ? ( // Kiểm tra cả chuỗi rỗng
              <img
                src={company.logo}
                alt={company.companyName}
                className="company-detail__logo"
              />
            ) : (
              <div className="company-detail__logo-placeholder">
                {company.companyName.charAt(0)}
              </div>
            )}

            <h1>{company.companyName}</h1>

            <div className="company-detail__grid">
              <p>
                <i className="fas fa-map-marker-alt"></i>
                <strong>Địa chỉ:</strong> {company.address || "Đang cập nhật"}
              </p>
              <p>
                <i className="fas fa-users"></i>
                <strong>Số lượng nhân sự:</strong>{" "}
                {company.quantityPeople || "N/A"}
              </p>
              <p>
                <i className="fas fa-clock"></i>
                <strong>Thời gian làm việc:</strong>{" "}
                {company.workingTime || "N/A"}
              </p>
              <p>
                <i className="fas fa-globe"></i>
                <strong>Website:</strong>{" "}
                {company.website && company.website !== "" ? (
                  <a href={company.website} target="_blank" rel="noreferrer">
                    {company.website.replace(/(^\w+:|^)\/\//, "")}{" "}
                    {/* Hiển thị URL gọn gàng */}
                  </a>
                ) : (
                  "Đang cập nhật"
                )}
              </p>
            </div>

            <p
              style={{
                marginTop: "1rem",
                color: "#4b5563",
                fontSize: "1.1rem",
              }}
            >
              <i
                className="fas fa-briefcase"
                style={{ marginRight: "8px", color: "#f59e0b" }}
              ></i>
              **({jobs.length} công việc đang tuyển)**
            </p>
          </div>
        </div>
      </div>

      <div className="company-detail__container">
        {/* 2. Mô tả và Nội dung */}
        <div className="company-detail__description">
          <h3>Mô tả ngắn</h3>
          <p>{company.description || "Chưa có mô tả ngắn cho công ty này."}</p>
          {company.detail && company.detail !== "" && (
            <>
              <h3>Mô tả chi tiết</h3>
              {/* Giả định detail có thể chứa HTML, nên dùng dangerouslySetInnerHTML nếu chắc chắn dữ liệu an toàn */}
              <div dangerouslySetInnerHTML={{ __html: company.detail }} />
            </>
          )}
          {!company.detail && <p>Chưa có mô tả chi tiết cho công ty này.</p>}{" "}
          {/* Thông báo nếu không có detail */}
        </div>

        {/* 3. Danh sách Job đang tuyển */}
        <div className="company-detail__jobs">
          <h2>Danh sách các công việc đang tuyển</h2>

          {jobs.length === 0 ? (
            <p className="job-list-empty">
              <i className="fas fa-info-circle"></i>
              Hiện tại công ty chưa có công việc nào đang tuyển.
            </p>
          ) : (
            <div className="company-detail__job-list">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="company-detail__job-item"
                  onClick={() => navigate(`/job/${job.id}`)}
                >
                  <h3>{job.name}</h3>
                  <p>
                    <strong>Mức lương:</strong> {job.salary}
                  </p>
                  <p>
                    <strong>Thành phố:</strong>{" "}
                    {Array.isArray(job.city) ? job.city.join(", ") : job.city}
                  </p>
                  <p>
                    <strong>Tags:</strong>
                    <span className="job-tags">
                      {job.tags?.slice(0, 3).join(", ")}
                      {job.tags?.length > 3 && ` (+${job.tags.length - 3})`}
                    </span>
                  </p>
                  <p>
                    <strong>Ngày đăng:</strong>{" "}
                    {job.createAt
                      ? new Date(job.createAt).toLocaleDateString("vi-VN")
                      : "N/A"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ChatButton companyId={company.id} />


    </div>
  );
};

export default CompanyDetailPage;
