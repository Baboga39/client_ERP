import React from "react";
import classNames from "classnames";

const ThemedButton = ({
  children,
  onClick,
  disabled,
  variant = "primary", // "primary" | "accent" | "secondary" | "success" | "warning"
  className = "",
  theme,
  ...rest
}) => {
  const styles = {
    primary: theme?.primary || "bg-orange-500",
    accent: theme?.accent || "bg-rose-500",
    secondary: theme?.secondary || "bg-slate-500",
    success: theme?.success || "bg-green-500",
    warning: theme?.warning || "bg-yellow-500",
  };

  const lightStyles = {
    primary: theme?.primaryLight || "bg-orange-100 text-orange-500",
    accent: theme?.accentLight || "bg-rose-100 text-rose-500",
    secondary: theme?.secondaryLight || "bg-slate-100 text-slate-500",
    success: "bg-green-100 text-green-600",
    warning: "bg-yellow-100 text-yellow-600",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      {...rest}
      className={classNames(
        "inline-flex items-center gap-2 px-3 py-1 rounded-lg font-medium transition-all duration-200 shadow hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none",
        disabled ? lightStyles[variant] : styles[variant],
        disabled && "cursor-not-allowed",
        !disabled && "text-white",
        className
      )}
    >
      {children}
    </button>
  );
};

export default ThemedButton;
