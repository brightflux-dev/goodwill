import React from "react";
// Updated imports
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const Layout = ({ children }) => {
  // ... (rest of the component code remains the same)
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <Header />
        <main className="flex-1">
          <div className="px-4 lg:px-10 py-5">
            <div className="layout-content-container flex flex-col max-w-[1200px] mx-auto flex-1">
              {children}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
