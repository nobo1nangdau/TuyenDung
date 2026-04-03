// src/pages/JobDetailUserPage.jsx
import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { get, post } from "../helpers/api";
import ReactMarkdown from "react-markdown";
import "../styles/assets/scss/_job-detail-user.scss";
import { useToast } from "../components/Alert/ToastContext";

const JobDetailUserPage = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [company, setCompany] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    description: "",
    linkProject: "",
    city: "",
  });

  const formRef = useRef(null);
  const { showToast } = useToast(); // <-- dùng toast

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobsData, companiesData] = await Promise.all([
          get("jobs"),
          get("companies"),
        ]);
        const currentJob = jobsData.find((j) => j.id === Number(id));
        if (!currentJob || !currentJob.status) {
          setJob(null);
          return;
        }
        setJob(currentJob);
        const jobCompany = companiesData.find(
          (c) => c.id === currentJob.idCompany
        );
        setCompany(jobCompany);
      } catch (err) {
        console.error("Lỗi fetch data chi tiết công việc:", err);
        setJob(null);
      }
    };
    fetchData();
  }, [id]);

  if (job === null) {
    return (
      <div className="job-detail-user__loading-error">
        <h2>Không tìm thấy công việc hoặc công việc không còn hiệu lực.</h2>
        <p>Vui lòng kiểm tra lại đường dẫn.</p>
      </div>
    );
  }

  if (!company) return <p>Đang tải thông tin công ty...</p>;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newCV = {
      idJob: job.id,
      idCompany: company.id,
      ...formData,
      statusRead: false,
      createAt: new Date().toISOString(),
    };

    try {
      await post("cv", newCV);

      showToast(
        "Ứng tuyển thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.",
        "success"
      );

      setFormData({
        name: "",
        phone: "",
        email: "",
        description: "",
        linkProject: "",
        city: "",
      });
    } catch (err) {
      console.error("Lỗi khi gửi CV:", err);

      showToast("Có lỗi khi gửi CV! Vui lòng thử lại sau.", "error");
    }
  };

  return (
    <div className="job-detail-user">
      {/* Thông tin chi tiết công việc */}
      <div>
        <div className="job-detail-user__header">
          <h1>{job.name}</h1>
          <button
            className="job-detail-user__btn-apply"
            onClick={() =>
              formRef.current.scrollIntoView({ behavior: "smooth" })
            }
          >
            Ứng tuyển ngay
          </button>
        </div>

        <div className="job-detail-user__info">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "1.5rem",
            }}
          >
            <img
              src={company.logo || "placeholder.png"}
              alt={company.companyName}
              className="job-detail-user__company-logo"
            />
            <h3 style={{ marginLeft: "1rem", marginTop: 0 }}>
              <a
                href={`/company/${company.id}`}
                style={{ textDecoration: "none", color: "#1f2937" }}
              >
                {company.companyName}
              </a>
            </h3>
          </div>

          <div>
            <strong>Mức lương:</strong> {job.salary}
          </div>

          <div>
            <strong>Thành phố:</strong>{" "}
            {job.city?.length > 0 ? (
              <span
                className="tags-list"
                style={{ display: "inline-flex", marginLeft: "5px" }}
              >
                {job.city.map((c, index) => (
                  <span key={index} className="tag-item">
                    {c}
                  </span>
                ))}
              </span>
            ) : (
              "Chưa xác định"
            )}
          </div>

          <div>
            <strong>Tags/Kỹ năng:</strong>{" "}
            {job.tags?.length > 0 ? (
              <div className="tags-list">
                {job.tags.map((tag, index) => (
                  <span key={index} className="tag-item">
                    {tag}
                  </span>
                ))}
              </div>
            ) : (
              "Không có"
            )}
          </div>

          <div>
            <strong>Địa chỉ công ty:</strong> {company.address}
          </div>
          <div>
            <strong>Thời gian đăng:</strong> {job.createAt}
          </div>

          <hr style={{ margin: "2rem 0", borderColor: "#f3f4f6" }} />

          <h3 className="job-detail-user__section-title">Mô tả công việc</h3>
          <div className="job-detail-user__content">
            <ReactMarkdown>{job.description}</ReactMarkdown>
          </div>

          <h3 className="job-detail-user__section-title">
            Giới thiệu về công ty
          </h3>
          <p>{company.description}</p>
        </div>
      </div>

      {/* Form ứng tuyển */}
      <div className="job-detail-user__form" ref={formRef}>
        <h2>Ứng tuyển công việc này</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Họ tên (*)</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Số điện thoại (*)</label>
            <input
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Email (*)</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Giới thiệu bản thân / Lý do ứng tuyển (*)</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Link CV và Project đã làm (Quan trọng)</label>
            <input
              name="linkProject"
              type="url"
              placeholder="Google Drive, Github, Portfolio..."
              value={formData.linkProject}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label>Thành phố ứng tuyển (*)</label>
            <select
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              required
            >
              <option value="">-- Chọn thành phố --</option>
              {job.city?.map((c, index) => (
                <option key={index} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <button type="submit">Gửi CV</button>
        </form>
      </div>
    </div>
  );
};

export default JobDetailUserPage;
