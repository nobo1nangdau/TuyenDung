// src/components/admin/AdminFooter.jsx
import React from "react";
import { Link } from "react-router-dom"; // Giả định dùng react-router-dom cho liên kết
import "../../styles/assets/scss/_admin-footer.scss";

const AdminFooter = () => {
    // Lấy năm hiện tại để tự động cập nhật bản quyền
    const currentYear = new Date().getFullYear();

    return (
        <footer className="admin-footer">
            <div className="admin-footer__content">
                <p className="admin-footer__copyright">
                    © {currentYear} **MyCompany**. All rights reserved.
                </p>
                
                <div className="admin-footer__links">
                    {/* Các liên kết quan trọng trong khu vực admin */}
                    <Link to="/admin/help" className="admin-footer__link">Trợ giúp</Link>
                    <span className="admin-footer__separator">|</span>
                    <Link to="/policy" className="admin-footer__link">Chính sách Bảo mật</Link>
                    <span className="admin-footer__separator">|</span>
                    <Link to="/terms" className="admin-footer__link">Điều khoản Dịch vụ</Link>
                </div>
            </div>
        </footer>
    );
};

export default AdminFooter;