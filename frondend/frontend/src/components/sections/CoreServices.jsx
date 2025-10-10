// src/components/sections/CoreServices.jsx

import React from "react";
// Using absolute import for the reusable card
import ServiceCard from "@/components/ui/ServiceCard";

const servicesData = [
  {
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBGr2Y0QnsdlywGgDi2Wxp74VVsLLuPGVu7BQLnsa6wRtCr25R77GPbizPMf62C0KATbajQVtqzy35zSAe34TnXle17-jJrPjjg3QHND0NsSffypi_TUFTpVEr6ukD4U7qPo70_7hQVq3_WMXdOQZos3ulZOxWrZoTk9BDrW3zuKqv4tphGdDvzFOcC4vB9lB3iRxfdGREYiczZw0faM5HAmeSHvE_eX3LAkG42aglJxxvjO8bLBf7aIEISoIeo57JaAOBQgg4XfBo",
    category: "Residential Care",
    title: "Dementia Care",
    description:
      "Specialized, compassionate care and a safe environment for patients with dementia.",
    accent: "residential",
  },
  {
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCZ81NxAQDx2iNvl8rPf1H0eSj8Cgz8GFMBoTeA-VNdAQrSsqn7BC0MOXlZMHd7GJBtwdDXXtQZAPmYaqUd7JLXqIrzgexcNZPUJbZRhKCbzGhkmDyQYY7-NuqzE0o3tf4zqcvRWCHeeGjXl3AFRu_aSHo7G-Am_aPzuRAle_SlQXaUtJqcRraHrnOQupoqUY_54tsP_H9RpIYVyW04HsQV-YFarg828zQdxkifh87lRjgeCbLQtcEaPpPe94UFleJIod5emszgdFA",
    category: "Home Health Care",
    title: "Neuro Physiotherapy",
    description:
      "Targeted rehabilitation programs for neurological conditions, delivered in the comfort of your home.",
    accent: "homeHealth",
  },
  {
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAH2r0xt1kBNL2O6wBzbDuj0fxsFjDsqU69Um05dwhuK4EWJFKy8SJ5bX-6CITKy_zYWn6M6OUPFTNqAcZuLCHr_I82bynTkA2ro4vdLKFY0jyHyxCEqKTnzMwSv05BagVSYX5kKcS6jmfFvLXXRkMUURZ2dBeouRaGmFmludobxjjdj1qJIvSyeNWxPA3pHH6stuOgit-uGyTQgkL30XEKhvVJitR0VJW8FHQtzz99MzkCFuT2ywDwyJsjGmENsC1IyHmpqX4SKVA",
    category: "Home Health Care",
    title: "24/7 Home Nursing",
    description:
      "Continuous, round-the-clock professional nursing care for those with critical health needs.",
    accent: "homeHealth",
  },
  {
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD2TDa1k-Z3U-nLEZQSGHj0ps4DJQ94WwfNJ3vNUUiMhTmVvrG584A4ErYiEOVcKCZontKtWdpNE2M8BFz-WUEbHXTQlhsXUWV8QaFHmG-vG-8LEtp2C0WSTF5KJdYpTq4GhLUiEwSHRKUFBehwDx-X2kYlMtSoe7yeVod60oJL6i6aOV4QTNXdXyUnOVOAvncVSHeTYFzEa70xzovAwnMyOZZw3Rpy_9U1xhgK_1HUeiQDAhMkHEqQxHHXBrUtcq3PihPk7SwM5DQ",
    category: "Residential Care",
    title: "Post-Surgical Care",
    description:
      "Dedicated support and medical supervision to ensure a smooth and safe recovery after surgery.",
    accent: "residential",
  },
  {
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAWeSzoP2gsJk3pMUlDf4nW0zSsG4ORHgKOAH-so-L0rY_hc9rGFTgrVJ_2dVBH0eZ38r6wW1dPZks4LinlnNiUYLFfi1gLRBcqjZNbO74j93se1f_FM7BGZlc7-lPfNUdlAWu4eVSo6-xH6Q9qZ1KHZn4kowwG_C-zV5po09aXiJ1GMTfDGZRMFzsp2GQU6XHd121pgyuTI3vvn8ivI14W38iHEAruR8XHLSf-tOplyhPgcXyIMUlDUAUXxwtMbitX3ALLSn75vqU",
    category: "Residential Care",
    title: "Assisted Living",
    description:
      "A vibrant community offering comfortable, safe living with personalized assistance for seniors.",
    accent: "residential",
  },
  {
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAgzrQdt03-lqWFke_WuxBxEtRPUDmROzENcDpLxmoQBIUCXlcppDywe_v_t-hF28JrVlGWU8unkaQEpMQG4O6qa5VOmuMJZ3CgeRZvzvYkjXyKxr4rWV_1sIpD3ziT1JWdqNgCXaZ2ecr54b5BVREJZlk924FFFJaJ-RpgLfHrvO6CwpWZjsArmoqtvghB41Bfk3W8Xg6VISFlQYfC-x8HSvHKdJoUADZJs-2Qj8-20mVVncTwBthRnXjGK-Wi-Qh9tgOxuyXszR4",
    category: "Home Health Care",
    title: "Post-Operative Care",
    description:
      "Comprehensive in-home care and support to facilitate a quick and comfortable recovery after your operation.",
    accent: "homeHealth",
  },
];

const CoreServices = () => {
  return (
    <>
      <h2 className="text-text-light dark:text-text-dark text-3xl font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-12 text-center">
        Our Core Services
      </h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8 p-4">
        {servicesData.map((service, index) => (
          <ServiceCard
            key={index}
            imageUrl={service.imageUrl}
            category={service.category}
            title={service.title}
            description={service.description}
            accentColor={service.accent}
          />
        ))}
      </div>
    </>
  );
};

export default CoreServices;
