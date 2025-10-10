import React from "react";
// Updated imports
import HeroSection from "@/components/sections/HeroSection";
import CalloutCards from "@/components/sections/CalloutCards";
import MissionVision from "@/components/sections/MissionVision";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import CoreServices from "@/components/sections/CoreServices";

const Home = () => {
  return (
    <>
      <HeroSection />
      <CalloutCards />
      <MissionVision />
      <WhyChooseUs />
      <CoreServices />
    </>
  );
};

export default Home;
