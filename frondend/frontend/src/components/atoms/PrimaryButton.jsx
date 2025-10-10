// components/atoms/PrimaryButton.jsx
import React from "react";

const PrimaryButton = ({
  children,
  className = "",
  onClick,
  type = "primary",
}) => {
  const baseClasses =
    "flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 text-sm font-bold leading-normal tracking-[0.015em] transition-colors";

  const styleClasses =
    type === "primary"
      ? "bg-primary text-white hover:bg-primary/90"
      : "bg-home-health-accent text-white hover:bg-home-health-accent/90";

  return (
    <button
      className={`${baseClasses} ${styleClasses} ${className}`}
      onClick={onClick}
    >
      <span className="truncate">{children}</span>
    </button>
  );
};

export default PrimaryButton;
