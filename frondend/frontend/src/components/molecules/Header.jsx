// components/molecules/Header.jsx
import React, { useState } from "react";
import { MenuOutlined } from "@ant-design/icons";
import { Button, Drawer } from "antd";
import PrimaryButton from "../atoms/PrimaryButton";

const NAV_ITEMS = [
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Gallery", href: "#gallery" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const showDrawer = () => setOpen(true);
  const onClose = () => setOpen(false);

  // Reusable Nav Menu component (for both desktop and mobile)
  const NavMenu = ({ isMobile = false }) => (
    <div
      className={`flex items-center gap-9 ${
        isMobile ? "flex-col items-start gap-4" : ""
      }`}
    >
      {NAV_ITEMS.map((item) => (
        <a
          key={item.name}
          href={item.href}
          className="text-text-light dark:text-text-dark text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary"
          onClick={isMobile ? onClose : undefined}
        >
          {item.name}
        </a>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 bg-background-light dark:bg-background-dark/80 backdrop-blur-sm">
      <div className="px-4 lg:px-10">
        <div className="flex items-center justify-between whitespace-nowrap border-b border-solid border-primary/20 py-3 max-w-[1200px] mx-auto">
          {/* Logo/Branding */}
          <div className="flex items-center gap-4 text-home-health-accent">
            {/* <LocalHospitalOutlined className="text-3xl" /> */}
            <h2 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight tracking-[-0.015em]">
              Goodwill Nursing and Physiotherapy Care
            </h2>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex flex-1 justify-end gap-8">
            <NavMenu />
            <PrimaryButton className="h-10 px-4">
              Book a Consultation
            </PrimaryButton>
          </div>

          {/* Mobile Navigation Toggle (Antd Button) */}
          <div className="md:hidden">
            <Button type="text" onClick={showDrawer} className="!p-0">
              <MenuOutlined className="text-3xl text-text-light dark:text-text-dark" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (Antd Drawer) */}
      <Drawer
        title="Navigation"
        placement="right"
        onClose={onClose}
        open={open}
        className="dark:bg-background-dark" // Tailwind class on Antd component
      >
        <NavMenu isMobile={true} />
        <div className="mt-8">
          <PrimaryButton className="w-full h-10 px-4">
            Book a Consultation
          </PrimaryButton>
        </div>
      </Drawer>
    </header>
  );
};

export default Header;
