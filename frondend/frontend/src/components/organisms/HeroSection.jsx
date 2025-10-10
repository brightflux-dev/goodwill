// components/organisms/HeroSection.jsx
import React from "react";
import PrimaryButton from "../atoms/PrimaryButton";
import ServiceValueCard from "../molecules/ServiceValueCard";

// Data structure for the two main cards below the hero
const SERVICE_VALUES = [
  {
    icon: "family_restroom",
    title: "Explore Residential Care",
    subtitle: "Old Age Home & Assisted Living",
    accent: "residential-accent",
    link: "#residential",
  },
  {
    icon: "home_health",
    title: "Find Home Health Care",
    subtitle: "Nursing & Physiotherapy at Home",
    accent: "home-health-accent",
    link: "#home-health",
  },
];

const HeroSection = () => {
  // Note: The original image URL is a placeholder. Use a real image for production.
  const heroImageStyle = {
    backgroundImage:
      'linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.5) 100%), url("https://picsum.photos/1200/600")',
  };

  return (
    <section className="relative -mt-3">
      {" "}
      {/* Negative margin to pull the hero up */}
      <div className="px-4 lg:px-10 py-5">
        <div className="max-w-[1200px] mx-auto">
          <div
            className="flex min-h-[520px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-center justify-center p-4 text-center"
            style={heroImageStyle}
          >
            <div className="flex flex-col gap-4 max-w-4xl">
              <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] md:text-6xl">
                Compassionate Rehabilitation & Nursing Care
              </h1>
              <h2 className="text-white/90 text-lg font-normal leading-normal md:text-xl">
                Your trusted partner for residential and at-home elder care in
                Coimbatore.
              </h2>
            </div>
          </div>
        </div>
      </div>
      {/* Service Cards overlaid on the hero section */}
      <div className="px-4 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 -mt-20 z-10 relative max-w-[1200px] mx-auto">
          {SERVICE_VALUES.map((service) => (
            <ServiceValueCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Sub-component for the cards below the hero
const ServiceValueCard = ({ icon, title, subtitle, accent, link }) => (
  <div
    className="bg-background-light dark:bg-background-dark shadow-xl rounded-xl p-8 flex flex-col items-center text-center border-t-4 hover:scale-105 transition-transform duration-300"
    style={{ borderColor: `var(--color-${accent})` }} // Use inline style for dynamic border color from Tailwind config
  >
    <span className={`material-symbols-outlined text-5xl text-${accent} mb-4`}>
      {icon}
    </span>
    <h3 className="text-2xl font-bold text-text-light dark:text-text-dark">
      {title}
    </h3>
    <p className="text-text-light/80 dark:text-text-dark/80 mb-6">{subtitle}</p>
    <PrimaryButton
      type={accent === "home-health-accent" ? "accent" : "primary"}
      className="h-12 px-5"
      onClick={() => (window.location.href = link)}
    >
      Learn More
    </PrimaryButton>
  </div>
);

export default HeroSection;
