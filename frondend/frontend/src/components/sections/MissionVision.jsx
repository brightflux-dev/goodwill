// src/components/sections/MissionVision.jsx

import React from "react";

const MissionVision = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-2 gap-12 p-4 mt-16">
      {/* Mission & Vision Section */}
      <div className="flex flex-col gap-6">
        <div className="flex items-start gap-4">
          <span className="material-symbols-outlined text-4xl text-home-health-accent mt-1">
            visibility
          </span>
          <div>
            <h3 className="text-2xl font-bold text-text-light dark:text-text-dark">
              Our Vision
            </h3>
            <p className="text-text-light/80 dark:text-text-dark/80">
              To be the most trusted and respected provider of elder care and
              rehabilitation services in the region, recognized for our
              compassionate approach and clinical excellence.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <span className="material-symbols-outlined text-4xl text-primary mt-1">
            track_changes
          </span>
          <div>
            <h3 className="text-2xl font-bold text-text-light dark:text-text-dark">
              Our Mission
            </h3>
            <p className="text-text-light/80 dark:text-text-dark/80">
              To enhance the quality of life for our clients by providing
              personalized, high-quality nursing and physiotherapy care,
              fostering independence, dignity, and well-being.
            </p>
          </div>
        </div>
      </div>

      {/* About Us Card */}
      <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-8">
        <h3 className="text-2xl font-bold text-text-light dark:text-text-dark mb-4">
          About Us
        </h3>
        <p className="text-text-light/80 dark:text-text-dark/80 mb-4">
          Goodwill Nursing and Physiotherapy Care has been a pillar of the
          Coimbatore community for over 15 years. We offer a seamless continuum
          of care, from our state-of-the-art residential facility to
          comprehensive in-home health services, ensuring our clients receive
          the right support at the right time.
        </p>
        <a className="text-primary font-bold hover:underline" href="#">
          Read More About Our Journey
        </a>
      </div>
    </div>
  );
};

export default MissionVision;
