import React from "react";

const ServiceCard = ({
  imageUrl,
  category,
  title,
  description,
  accentColor = "primary", // Allows dynamic styling based on service type
}) => {
  const textColor =
    accentColor === "residential"
      ? "text-residential-accent"
      : "text-home-health-accent";

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-primary/20 p-6 bg-background-light dark:bg-background-dark shadow-md hover:scale-105 transition-transform duration-300">
      <div
        className="w-full h-48 bg-center bg-no-repeat aspect-video bg-cover rounded-lg"
        style={{ backgroundImage: `url("${imageUrl}")` }}
      ></div>
      <div>
        <p className={`${textColor} font-semibold text-sm`}>{category}</p>
        <p className="text-text-light dark:text-text-dark text-xl font-bold leading-normal">
          {title}
        </p>
        <p className="text-text-light/80 dark:text-text-dark/80 text-sm font-normal leading-normal">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ServiceCard;
