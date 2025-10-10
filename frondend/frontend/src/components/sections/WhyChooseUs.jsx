// src/components/sections/WhyChooseUs.jsx

import React from "react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: "health_and_safety",
      color: "primary",
      title: "Experienced Team",
      description:
        "Our certified nurses and physiotherapists have extensive experience in geriatric and rehabilitative care.",
    },
    {
      icon: "person_pin_circle",
      color: "home-health-accent",
      title: "Personalized Care Plans",
      description:
        "We tailor our services to the unique needs and preferences of each individual client.",
    },
    {
      icon: "real_estate_agent",
      color: "primary",
      title: "Holistic Approach",
      description:
        "We focus on the physical, mental, and emotional well-being of our clients for a comprehensive recovery.",
    },
  ];
  //   flex flex-col gap-4 rounded-xl border border-primary/20 p-6 bg-background-light dark:bg-background-dark shadow-md hover:scale-105 transition-transform duration-300
  return (
    <div className="py-16 px-4">
      <h2 className="text-text-light dark:text-text-dark text-3xl font-bold leading-tight tracking-[-0.015em] text-center mb-12">
        Why Choose Us?
      </h2>
      <div className="flex  gap-4 ">
        {reasons.map((reason, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center gap-4 p-6 rounded-xl border border-primary/20 bg-background-light dark:bg-background-dark shadow-md"
          >
            <div
              className={`flex items-center justify-center size-16 rounded-full bg-${reason.color}/10 mb-4`}
            >
              <span
                className={`material-symbols-outlined text-4xl text-${reason.color}`}
              >
                {reason.icon}
              </span>
            </div>
            <h4 className="text-xl font-bold text-text-light dark:text-text-dark">
              {reason.title}
            </h4>
            <p className="text-text-light/80 dark:text-text-dark/80 text-sm">
              {reason.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyChooseUs;
