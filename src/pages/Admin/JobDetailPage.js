// src/pages/admin/JobDetailPage.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { get, put } from "../../helpers/api";
import "../../styles/assets/scss/_job-detail.scss";

const JobDetailPage = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await get(`jobs/${id}`);
                
                // Chuẩn hóa dữ liệu: tags từ object {value, label} hoặc string[] sang string[]
                const normalizedTags = Array.isArray(res.tags) 
                    ? res.tags.map(t => t.value || t.label || t).filter(Boolean) 
                    : [];

                const jobWithTags = {
                    ...res,
                    tags: normalizedTags,
                    city: Array.isArray(res.city) ? res.city : [res.city].filter(Boolean), 
                };
                setJob(jobWithTags);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    const handleToggleStatus = async () => {
        setUpdating(true);
        try {
            const newStatus = !job.status;
            // Dùng PUT để gửi toàn bộ object, đảm bảo backend nhận đủ dữ liệu
            const updatedJob = {
                ...job,
                status: newStatus,
                updatedAt: new Date().toISOString(),
                // Lưu ý: Đảm bảo format tags và city gửi đi là format mà API của bạn yêu cầu
            };
            
            await put(`jobs/${id}`, updatedJob);
            
            // Cập nhật state cục bộ sau khi PUT thành công
            setJob(prev => ({ ...prev, status: newStatus, updatedAt: updatedJob.updatedAt }));
            alert(`Cập nhật trạng thái thành công! Job đã được ${newStatus ? 'BẬT' : 'TẮT'}.`);
        } catch (err) {
            console.error(err);
            alert("Cập nhật trạng thái thất bại!");
        } finally {
            setUpdating(false);
        }
    };

    const formatDate = (dateString) => {
        const d = new Date(dateString);
        return !isNaN(d) ? d.toLocaleString("vi-VN") : "Không có dữ liệu";
    };

    if (loading) return <p className="loading-state">Đang tải chi tiết Job...</p>;
    if (!job) return <p className="error-state">Job không tồn tại hoặc đã bị xóa.</p>;

    return (
        <div className="job-detail">
            <h1>{job.name || job.title || "Tên Job không xác định"}</h1>

            {/* Trạng thái và Nút hành động */}
            <div className="job-status-section">
                <div className="job-status-info">
                    <strong>Trạng thái hiện tại:</strong>{" "}
                    <span className={job.status ? "job-status--active" : "job-status--inactive"}>
                        {job.status ? "ĐANG HOẠT ĐỘNG" : "ĐÃ TẮT"}
                    </span>
                </div>
                
                <button
                    className={`job-detail__btn ${
                        job.status ? "job-detail__btn--deactivate" : "job-detail__btn--activate"
                    }`}
                    onClick={handleToggleStatus}
                    disabled={updating}
                >
                    {updating 
                        ? "Đang xử lý..." 
                        : job.status ? "🔴 TẮT Job" : "🟢 BẬT Job"}
                </button>
            </div>
            
            {/* Thông tin chính */}
            <div className="job-info-details">
                <p>
                    <strong>Lương:</strong> {job.salary || "Thỏa thuận"}
                </p>
                <p>
                    <strong>Ngày đăng:</strong> {formatDate(job.createdAt)}
                </p>
                <p>
                    <strong>Cập nhật gần nhất:</strong> {formatDate(job.updatedAt || job.createdAt)}
                </p>
                
                {/* Tags */}
                <p>
                    <strong>Tags/Kỹ năng:</strong>
                    <div className="tag-list">
                        {job.tags.length > 0 ? (
                            job.tags.map((tag, idx) => <span key={idx}>{tag}</span>)
                        ) : (
                            <span>Không có tags</span>
                        )}
                    </div>
                </p>
                
                {/* Thành phố */}
                <p>
                    <strong>Thành phố:</strong>
                    <div className="city-list">
                        {job.city.length > 0 ? (
                            job.city.map((city, idx) => <span key={idx}>{city}</span>)
                        ) : (
                            <span>Toàn quốc</span>
                        )}
                    </div>
                </p>
            </div>

            {/* Mô tả chi tiết */}
            <div className="job-description">
                <h2>Mô tả chi tiết</h2>
                <div className="description-content">
                    {job.description || "Không có mô tả chi tiết cho công việc này."}
                </div>
            </div>
        </div>
    );
};

export default JobDetailPage;