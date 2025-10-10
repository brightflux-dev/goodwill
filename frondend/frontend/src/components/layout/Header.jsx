// src/components/layout/Header.jsx

import React from "react";
// Using absolute import for the reusable button
import PrimaryButton from "@/components/ui/PrimaryButton";
import { Dropdown } from "antd"; // Example of potential AntD component usage

const NavLink = ({ href, children }) => (
  <a
    className="text-text-light dark:text-text-dark text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary transition-colors"
    href={href}
  >
    {children}
  </a>
);

const Header = () => {
  const navPages = [
    { label: "About Us", path: "#about" },
    { label: "Services", path: "#services" },
    { label: "Gallery", path: "#gallery" },
    { label: "Testimonials", path: "#testimonials" },
    { label: "Contact", path: "#contact" },
  ]; //["About Us","Services","Gallery","Testimonials","Contact"]
  return (
    <header className="sticky top-0 z-50 bg-background-light dark:bg-background-dark/80 backdrop-blur-sm">
      <div className="px-4 lg:px-10">
        <div className="flex items-center justify-between whitespace-nowrap border-b border-solid border-primary/20 px-4 lg:px-10 py-3 max-w-[1200px] mx-auto">
          {/* Logo/Branding */}
          <div className="flex items-center gap-4 text-primary">
            <div className="size-6">
              <span className="material-symbols-outlined text-3xl text-home-health-accent">
                local_hospital
              </span>
            </div>
            <h2 className="text-text-light mw-[100px] overflow-wrap dark:text-text-dark text-lg font-bold leading-tight tracking-[-0.015em]">
              Goodwill Nursing and Physiotherapy Care
            </h2>
          </div>

          {/* Desktop Navigation */}
          <div className=" md:flex small:hidden flex-1 justify-end gap-8">
            <div className="flex items-center gap-9">
              {navPages.map((page) => (
                <NavLink key={page.label} href={page.path}>
                  {page.label}
                </NavLink>
              ))}
            </div>
            <PrimaryButton className="h-10 px-4">
              Book a Consultation
            </PrimaryButton>
          </div>

          {/* Mobile Menu Button (AntD integration example) */}
          <div className="md:hidden">
            <Dropdown
              menu={{
                items: navPages.map((page) => ({
                  key: page.label,
                  label: <NavLink href={page.path}>{page.label}</NavLink>,
                })),
                className:
                  "bg-background-light dark:bg-background-dark/80 backdrop-blur-sm",
              }}
              placement="bottomRight"
            >
              <button className="text-text-light dark:text-text-dark">
                <span className="material-symbols-outlined text-3xl">menu</span>
              </button>
            </Dropdown>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
