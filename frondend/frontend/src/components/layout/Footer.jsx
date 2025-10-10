// src/components/layout/Footer.jsx

import React from "react";
import { FaFacebook, FaTwitter, FaGithub } from "react-icons/fa"; // Assumes you installed react-icons

const Footer = () => {
  return (
    <footer className="bg-primary/10 dark:bg-primary/20 text-text-light dark:text-text-dark mt-16">
      <div className="max-w-[1200px] mx-auto px-4 lg:px-10 py-12 grid grid-cols-4 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-xl font-bold text-primary mb-2">
            Goodwill Nursing and Physiotherapy Care
          </h3>
          <p className="text-sm">
            Your trusted partner in compassionate elder care and specialized
            rehabilitation in Coimbatore, Tamil Nadu.
          </p>
          <div className="flex gap-4 mt-4">
            <a className="text-primary hover:text-primary/80" href="#">
              <FaFacebook className="w-6 h-6" />
            </a>
            <a className="text-primary hover:text-primary/80" href="#">
              <FaTwitter className="w-6 h-6" />
            </a>
            <a className="text-primary hover:text-primary/80" href="#">
              <FaGithub className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold mb-2 text-home-health-accent">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:text-primary" href="#">
                About Us
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Services
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Gallery
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#">
                Testimonials
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-bold mb-2 text-home-health-accent">Contact Us</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="material-symbols-outlined text-base mt-1">
                location_on
              </span>
              <span>
                123 Goodwill St, R.S. Puram, Coimbatore, Tamil Nadu 641002
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base">phone</span>
              <span>+91 987 654 3210</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base">email</span>
              <span>contact@goodwillcare.in</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-primary/20 mt-8 py-4">
        <p className="text-center text-xs text-text-light/70 dark:text-text-dark/70">
          © 2023 Goodwill Nursing and Physiotherapy Care. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
