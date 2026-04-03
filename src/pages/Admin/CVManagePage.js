// src/pages/admin/CVManagePage.jsx
import React, { useEffect, useState } from "react";
import { get, remove, patch } from "../../helpers/api"; // Thay put bằng patch cho việc cập nhật một trường duy nhất
import { useNavigate } from "react-router-dom";
import "../../styles/assets/scss/_cv-manage.scss";

const CVManagePage = () => {
  const [cvList, setCvList] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  // Giả định: companyId được lấy từ localStorage hoặc mặc định là 1 nếu không tồn tại
  const companyId = Number(localStorage.getItem("companyId")) || 1; 

  useEffect(() => {
    fetchCVs();
  }, [companyId]); // Thêm companyId vào dependency

  const fetchCVs = async () => {
    setLoading(true);
    try {
      // Tối ưu hóa API calls: Lấy Job và CV của công ty hiện tại
      // Gợi ý sử dụng query parameter để backend lọc (hoặc JSON Server filter)
      const [cvs, jobs] = await Promise.all([
          get(`cv?idCompany=${companyId}`), 
          get("jobs") // Lấy tất cả jobs để dễ dàng map tên
      ]);
      
      const myCVs = cvs.map((cv) => ({
        ...cv,
        // Dùng map để thêm tên job
        jobName: jobs.find((j) => j.id === cv.idJob)?.name || "Unknown Job",
        // Chuyển đổi ngày tháng
        sentDate: new Date(cv.createAt || cv.createdAt).toLocaleDateString("vi-VN", {
            year: 'numeric', month: '2-digit', day: '2-digit'
        }),
      }));
      setCvList(myCVs);
    } catch (err) {
      console.error("Lỗi khi tải dữ liệu CV:", err);
    } finally {
        setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa vĩnh viễn CV này?")) {
      try {
        await remove(`cv/${id}`);
        alert("Xóa CV thành công!");
        fetchCVs(); // Tải lại danh sách sau khi xóa
      } catch (err) {
        console.error("Lỗi khi xóa CV:", err);
        alert("Xóa CV thất bại!");
      }
    }
  };

  const handleViewDetail = async (cv) => {
    // Sử dụng PATCH thay vì PUT để chỉ cập nhật statusRead
    if (!cv.statusRead) {
      try {
        // Cập nhật trạng thái Đã đọc
        await patch(`cv/${cv.id}`, { statusRead: true });
        // Cập nhật state cục bộ để UI thay đổi ngay lập tức
        setCvList(prevList => prevList.map(item => 
            item.id === cv.id ? { ...item, statusRead: true } : item
        ));
      } catch (err) {
        console.error("Lỗi khi đánh dấu Đã đọc:", err);
      }
    }
    navigate(`/admin/cv/${cv.id}`);
  };
  
  if (loading) return <div className="loading-state">Đang tải danh sách CV...</div>;
  if (cvList.length === 0) return <div className="no-data-state">🎉 Hiện tại chưa có CV ứng tuyển nào.</div>;

  return (
    <div className="cv-manage">
      <h1 className="cv-manage__title">Quản lý CV ứng tuyển ({cvList.length})</h1>
      <table className="cv-manage__table">
        <thead>
          <tr>
            <th>Tên Job</th>
            <th>Họ tên</th>
            <th>Số điện thoại</th>
            <th>Email</th>
            <th>Ngày gửi</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {cvList.map((cv) => (
            <tr key={cv.id}>
              <td>{cv.jobName}</td>
              <td>{cv.name}</td>
              <td>{cv.phone}</td>
              <td>{cv.email}</td>
              <td>{cv.sentDate}</td>
              <td>
                <span className={`status-tag status-tag--${cv.statusRead ? "read" : "unread"}`}>
                  {cv.statusRead ? "Đã xem" : "Chưa xem"}
                </span>
              </td>
              <td>
                <button
                  className="cv-manage__btn cv-manage__btn--view"
                  onClick={() => handleViewDetail(cv)}
                >
                  👁️ Xem chi tiết
                </button>
                <button
                  className="cv-manage__btn cv-manage__btn--delete"
                  onClick={() => handleDelete(cv.id)}
                >
                  🗑️ Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CVManagePage;