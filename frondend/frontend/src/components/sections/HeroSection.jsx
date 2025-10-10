// src/components/sections/HeroSection.jsx

import React from "react";

const HeroSection = () => {
  const backgroundImage =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDODvNvQaLqCDfbVO7L9m3Nh6yYq_j9w89K9zXuTvoV5SQQLw59VBtSyIRbvz9HtMxA3xC99orSG2StZTzxk6PBUe12x4hntqrLaj5NVIBBFGvFSOyRO2jHKYokOTcRqifLTwcwZBLHu5MUGC-rKBAPjov6tdfEPMJdEUmhHFrey9qDqiE57qty8rVwFfqt6D83OTSYD-fVGeQOdPv0AZkNB0BFrHj1TsGRnlycEtt0HzjMO5-FSFpXo-bi01-JznDq0l6PYUjwOxU";

  return (
    <div className="@container">
      <div className="@[480px]:p-4">
        <div
          className="flex min-h-[520px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-4 text-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.5) 100%), url("${backgroundImage}")`,
          }}
        >
          <div className="flex flex-col gap-4 max-w-4xl">
            <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-6xl">
              Compassionate Rehabilitation & Nursing Care
            </h1>
            <h2 className="text-white/90 text-lg font-normal leading-normal @[480px]:text-xl">
              Your trusted partner for residential and at-home elder care in
              Coimbatore.
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
