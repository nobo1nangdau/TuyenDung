// src/components/Header/AdminHeader.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/assets/scss/_admin-header.scss";

const AdminHeader = () => {
    const navigate = useNavigate();

    return (
        <header className="admin-header">
            
            <div className="admin-header__logo">
                <span onClick={() => navigate("/admin/login")}>
                    TechJobs
                </span>
            </div>
            
            <div className="admin-header__actions">
                
                <button 
                    className="admin-header__btn admin-header__btn--home"
                    onClick={() => navigate("/")}
                >
                    🏠 Về Trang Chủ
                </button>

                <button 
                    className="admin-header__btn admin-header__btn--logout"
                    onClick={() => navigate("/admin/register")}
                >
                    🔑 Đăng Ký
                </button>
            </div>
            
        </header>
    );
};

export default AdminHeader;
