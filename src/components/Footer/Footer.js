import React from "react";
import "./Footer.scss";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        
        <div className="footer__grid">
          {/* Cột 1: Logo và Mô tả ngắn */}
          <div className="footer__column">
            <div className="footer__logo">TechJobs</div>
            <p className="footer__description">
              Nền tảng tìm kiếm việc làm IT hàng đầu Việt Nam. Kết nối bạn với những cơ hội tốt nhất.
            </p>
            <div className="footer__socials">
                {/* Icons mạng xã hội có thể được thêm vào đây */}
                <i className="fab fa-facebook-f"></i>
                <i className="fab fa-linkedin-in"></i>
                <i className="fab fa-youtube"></i>
            </div>
          </div>

          {/* Cột 2: Thông tin & Hỗ trợ */}
          <div className="footer__column">
            <h4 className="footer__heading">Thông tin & Hỗ trợ</h4>
            <ul className="footer__links">
              <li><a href="/about">Giới Thiệu</a></li>
              <li><a href="/faq">Câu hỏi thường gặp</a></li>
              <li><a href="/contact">Liên hệ</a></li>
              <li><a href="/terms">Điều khoản dịch vụ</a></li>
            </ul>
          </div>

          {/* Cột 3: Dành cho nhà tuyển dụng */}
          <div className="footer__column">
            <h4 className="footer__heading">Dành cho Nhà Tuyển Dụng</h4>
            <ul className="footer__links">
              <li><a href="/admin/login">Đăng tuyển dụng</a></li>
              <li><a href="/pricings">Bảng giá dịch vụ</a></li>
              <li><a href="/cv-search">Tìm kiếm CV</a></li>
            </ul>
          </div>

          {/* Cột 4: Ứng dụng di động (Ví dụ) */}
          <div className="footer__column">
            <h4 className="footer__heading">Tải Ứng dụng</h4>
            <p>Trải nghiệm tìm kiếm việc làm mượt mà hơn trên di động.</p>
            <div className="footer__app-links">
                {/*  */}
                {/*  */}
                <div className="app-link app-store">App Store</div>
                <div className="app-link google-play">Google Play</div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="footer__container">
          <p className="footer__text">
            © {currentYear} Tuyển Dụng IT
          </p>
          <p className="footer__text">
            Địa chỉ: Thành Phố Huế
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;