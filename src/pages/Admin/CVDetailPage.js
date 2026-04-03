// src/pages/admin/CVDetailPage.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { get, patch } from "../../helpers/api"; // Thêm patch cho việc cập nhật trạng thái
import "../../styles/assets/scss/_cv-detail.scss";

const CVDetailPage = () => {
    const { id } = useParams();
    const [cv, setCV] = useState(null);
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isMarking, setIsMarking] = useState(false); // Trạng thái đang đánh dấu

    useEffect(() => {
        const fetchCVDetail = async () => {
            try {
                const cvData = await get(`cv/${id}`);
                setCV(cvData);

                if (cvData?.idJob) {
                    const jobData = await get(`jobs/${cvData.idJob}`);
                    setJob(jobData);
                }
                
                // Tự động đánh dấu đã đọc khi mở trang (nếu chưa đọc)
                if (cvData && !cvData.statusRead) {
                    await updateCVStatus(true, cvData);
                }

            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchCVDetail();
    }, [id]);

    const updateCVStatus = async (newStatus, currentCV = cv) => {
        if (!currentCV || currentCV.statusRead === newStatus) return;

        setIsMarking(true);
        try {
            await patch(`cv/${id}`, { statusRead: newStatus });
            setCV(prev => ({ ...prev, statusRead: newStatus }));
            alert(`Đã đánh dấu CV ${newStatus ? 'ĐÃ ĐỌC' : 'CHƯA ĐỌC'}!`);
        } catch (err) {
            console.error("Lỗi cập nhật trạng thái CV:", err);
            alert("Cập nhật trạng thái thất bại.");
        } finally {
            setIsMarking(false);
        }
    };

    if (loading) return <p className="loading-state">Đang tải dữ liệu...</p>;
    if (!cv) return <p className="error-state">Không tìm thấy CV.</p>;

    const formatDate = (dateString) => {
        const d = new Date(dateString);
        return !isNaN(d) ? d.toLocaleDateString("vi-VN", {
            year: 'numeric', month: '2-digit', day: '2-digit', 
            hour: '2-digit', minute: '2-digit'
        }) : "Không có dữ liệu";
    };

    const getJobDate = (job, field) => {
        return formatDate(
            job[field] || job[field === "createAt" ? "createdAt" : "updatedAt"]
        );
    };

    // Chuẩn hóa link project/CV
    const linkProjects = Array.isArray(cv.linkProject)
        ? cv.linkProject
        : (cv.linkProject ? [cv.linkProject] : []);

    return (
        <div className="cv-detail">
            <h1 className="cv-detail__main-title">Chi tiết CV ứng viên</h1>
            
            {/* Thanh hành động và Trạng thái */}
            <div className="cv-detail__header-actions">
                <div className={`cv-detail__status-tag ${cv.statusRead ? 'read' : 'unread'}`}>
                    <i className={`fas ${cv.statusRead ? 'fa-check-circle' : 'fa-envelope'}`}></i>
                    {cv.statusRead ? 'ĐÃ ĐỌC' : 'CHƯA ĐỌC'}
                </div>

                <div className="cv-detail__action-buttons">
                    {linkProjects.length > 0 && (
                        <a 
                            href={linkProjects[0]} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="cv-detail__btn cv-detail__btn--view"
                        >
                            🔗 Xem CV/Project
                        </a>
                    )}
                    <button
                        onClick={() => updateCVStatus(!cv.statusRead)}
                        className={`cv-detail__btn ${cv.statusRead ? 'cv-detail__btn--mark-unread' : 'cv-detail__btn--mark-read'}`}
                        disabled={isMarking}
                    >
                        {isMarking ? (
                            'Đang xử lý...'
                        ) : cv.statusRead ? (
                            '✉️ Đánh dấu CHƯA ĐỌC'
                        ) : (
                            '✅ Đánh dấu ĐÃ ĐỌC'
                        )}
                    </button>
                </div>
            </div>
            
            {/* 1. Thông tin ứng viên */}
            <div className="cv-detail__section">
                <h2><i className="fas fa-user-circle"></i> Thông tin ứng viên</h2>
                <ul className="cv-detail__list">
                    <li>
                        <strong>Họ tên:</strong> {cv.name || "Không có dữ liệu"}
                    </li>
                    <li>
                        <strong>Email:</strong> {cv.email || "Không có dữ liệu"}
                    </li>
                    <li>
                        <strong>Số điện thoại:</strong> {cv.phone || "Không có dữ liệu"}
                    </li>
                    <li>
                        <strong>Ngày gửi CV:</strong> {formatDate(cv.createAt || cv.createdAt)}
                    </li>
                    <li>
                        <strong>Thành phố:</strong> {cv.city || "Không có dữ liệu"}
                    </li>
                </ul>
                
                <div className="cv-detail__description-box">
                    <strong><i className="fas fa-comment-dots"></i> Giới thiệu bản thân:</strong>
                    <p>{cv.description || "Ứng viên không cung cấp giới thiệu bản thân."}</p>
                </div>
            </div>

            {/* Link CV và Project */}
            {linkProjects.length > 0 && (
                <div className="cv-detail__section">
                    <h2><i className="fas fa-link"></i> Link CV & Project</h2>
                    <ul className="cv-detail__link-list">
                        {linkProjects.map((link, idx) => (
                            <li key={idx}>
                                <i className="fas fa-external-link-alt"></i>
                                <a href={link} target="_blank" rel="noopener noreferrer">
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* 2. Thông tin Job ứng tuyển */}
            {job ? (
                <div className="cv-detail__section cv-detail__job-info">
                    <h2><i className="fas fa-briefcase"></i> Thông tin Job ứng tuyển</h2>
                    <ul className="cv-detail__list">
                        <li className="job-name">
                            <h3><strong>Tên Job:</strong> {job.name || job.title || "Không có dữ liệu"}</h3>
                        </li>
                        <li>
                            <strong>Lương:</strong> <span className="salary-tag">{job.salary || "Thỏa thuận"}</span>
                        </li>
                        <li>
                            <strong>Tags:</strong> 
                            <div className="tag-list">
                                {job.tags && Array.isArray(job.tags) ? job.tags.map((tag, i) => (
                                    <span key={i} className="job-tag">{tag}</span>
                                )) : "Không có dữ liệu"}
                            </div>
                        </li>
                        <li>
                            <strong>Ngày đăng Job:</strong> {getJobDate(job, "createAt")}
                        </li>
                        <li>
                            <strong>Ngày cập nhật Job:</strong> {getJobDate(job, "updateAt")}
                        </li>
                    </ul>
                    <div className="cv-detail__job-description-box">
                        <strong>Mô tả Job:</strong>
                        <p>{job.description || "Không có mô tả Job."}</p>
                    </div>
                </div>
            ) : (
                <p className="cv-detail__section">Không tìm thấy Job ứng tuyển.</p>
            )}
        </div>
    );
};

export default CVDetailPage;