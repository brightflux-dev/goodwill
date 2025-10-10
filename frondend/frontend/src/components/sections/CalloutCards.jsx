// src/components/sections/CalloutCards.jsx

import React from "react";
// Using absolute import for the reusable button
import PrimaryButton from "@/components/ui/PrimaryButton";

const CalloutCard = ({ accent, icon, title, subtitle }) => {
  const accentClasses = {
    residential: {
      border: "border-residential-accent",
      text: "text-residential-accent",
      bg: "bg-residential-accent",
    },
    homeHealth: {
      border: "border-home-health-accent",
      text: "text-home-health-accent",
      bg: "bg-home-health-accent",
    },
  };

  const classes = accentClasses[accent];

  return (
    <div
      className={`bg-background-light dark:bg-background-dark shadow-xl rounded-xl p-8 flex flex-col items-center text-center border-t-4 ${classes.border} hover:scale-105 transition-transform duration-300`}
    >
      <span
        className={`material-symbols-outlined text-5xl ${classes.text} mb-4`}
      >
        {icon}
      </span>
      <h3 className="text-2xl font-bold text-text-light dark:text-text-dark">
        {title}
      </h3>
      <p className="text-text-light/80 dark:text-text-dark/80 mb-6">
        {subtitle}
      </p>
      {/* Reusing PrimaryButton structure for custom accent colors */}
      <button
        className={`flex items-center justify-center w-full rounded-lg h-12 px-5 text-white text-base font-bold leading-normal tracking-[0.015em] ${classes.bg} hover:${classes.bg}/90 transition-colors`}
      >
        <span className="truncate">Learn More</span>
      </button>
    </div>
  );
};

const CalloutCards = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-2 gap-8 -mt-20 z-10 relative p-4">
      <CalloutCard
        accent="residential"
        icon="family_restroom"
        title="Explore Residential Care"
        subtitle="Old Age Home & Assisted Living"
      />
      <CalloutCard
        accent="homeHealth"
        icon="home_health"
        title="Find Home Health Care"
        subtitle="Nursing & Physiotherapy at Home"
      />
    </div>
  );
};

export default CalloutCards;
