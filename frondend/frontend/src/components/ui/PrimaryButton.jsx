import React from "react";

const PrimaryButton = ({ children, className = "", ...props }) => {
  const defaultClasses =
    "flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors";

  return (
    <button className={`${defaultClasses} ${className}`} {...props}>
      <span className="truncate">{children}</span>
    </button>
  );
};

export default PrimaryButton;
