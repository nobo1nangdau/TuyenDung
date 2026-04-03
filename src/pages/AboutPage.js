import React from "react";
import "../styles/assets/scss/_about.scss";

const AboutPage = () => {
  return (
    <main className="about">
      <section className="about__hero">
        <div className="about__container">
          <h1 className="about__title">Giới thiệu về nền tảng Tuyển dụng IT</h1>
          <p className="about__subtitle">
            Kết nối nhân tài & cơ hội — Nơi nhà tuyển dụng gặp đúng người, nơi ứng viên tìm đúng nghề.
          </p>
        </div>
      </section>

      <section className="about__section">
        <div className="about__container">
          <h2 className="about__heading">Sứ mệnh của chúng tôi</h2>
          <p className="about__text">
            Chúng tôi cam kết xây dựng một nền tảng tuyển dụng minh bạch, hiệu quả và dễ dùng —
            nơi mọi cơ hội nghề nghiệp được hiện thực hóa cho người phù hợp, và mọi doanh nghiệp
            tiếp cận được nhân tài đúng năng lực. Mục tiêu: <strong>Mang cơ hội đến đúng người — đúng thời điểm — đúng khả năng.</strong>
          </p>
        </div>
      </section>

      <section className="about__section about__section--muted">
        <div className="about__container about__grid">
          <div className="about__col">
            <h3 className="about__subheading">Vì sao chọn chúng tôi?</h3>
            <ul className="about__list">
              <li className="about__item">Giao diện thân thiện, tìm việc & đăng tuyển nhanh chóng.</li>
              <li className="about__item">Bộ lọc thông minh giúp ứng viên tìm đúng kỹ năng, khu vực.</li>
              <li className="about__item">Quản lý CV & theo dõi ứng viên dễ dàng cho nhà tuyển dụng.</li>
              <li className="about__item">Bảo mật dữ liệu và hoạt động ổn định.</li>
            </ul>
          </div>

          <div className="about__col">
            <h3 className="about__subheading">Giá trị dành cho bạn</h3>
            <p className="about__text">
              Với ứng viên: tìm việc nhanh, ứng tuyển dễ — hồ sơ luôn sẵn sàng. Với nhà tuyển dụng:
              đăng tin, quản lý CV, trao đổi ứng viên — tất cả trong một dashboard trực quan.
            </p>
          </div>
        </div>
      </section>

      <section className="about__section">
        <div className="about__container">
          <h2 className="about__heading">Hành trình & tầm nhìn</h2>
          <p className="about__text">
            Bắt đầu từ mong muốn giải quyết các khó khăn trong tuyển dụng truyền thống, nền tảng
            được xây dựng bằng công nghệ hiện đại (React, API, data-driven). Trong tương lai, chúng tôi
            sẽ phát triển tính năng gợi ý công việc bằng AI, hồ sơ nghề nghiệp thông minh, và các
            công cụ phân tích thị trường lao động để hỗ trợ quyết định của cả doanh nghiệp và ứng viên.
          </p>
        </div>
      </section>

      <section className="about__section about__values">
        <div className="about__container about__grid">
          <div className="about__value">
            <h4 className="about__value-title">Đơn giản</h4>
            <p className="about__value-desc">Giao diện trực quan, thao tác ít bước — tiết kiệm thời gian.</p>
          </div>
          <div className="about__value">
            <h4 className="about__value-title">Minh bạch</h4>
            <p className="about__value-desc">Mô tả công việc rõ ràng, thông tin tuyển dụng được kiểm duyệt.</p>
          </div>
          <div className="about__value">
            <h4 className="about__value-title">Hiệu quả</h4>
            <p className="about__value-desc">Tối ưu quy trình tuyển dụng — giảm thời gian và chi phí tuyển dụng.</p>
          </div>
        </div>
      </section>

      
    </main>
  );
};

export default AboutPage;
