// pages/Layout.jsx
import React from "react";
import Header from "../components/molecules/Header";
import SiteFooter from "../components/organisms/SiteFooter";

const Layout = ({ children }) => {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <Header />
        {children}{" "}
        {/* This is where Home.jsx or any other page content is rendered */}
        <SiteFooter />
      </div>
    </div>
  );
};

export default Layout;
