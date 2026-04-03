import React from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import "../../src/styles/assets/scss/_layout.scss";

const MainLayout = ({ children }) => {
  return (
    <div className="layout">
      <Header />
      <main className="layout__body">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
