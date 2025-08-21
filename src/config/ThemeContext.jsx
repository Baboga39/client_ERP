// src/config/ThemeContext.jsx
import React, { createContext, useState } from "react";

// 🎨 Color Schemes
export const colorSchemes = {
  nature: {
    name: "Nature",
    css: {
      primary: "bg-gradient-to-r from-emerald-600 to-teal-600",
      primaryLight: "bg-emerald-50 text-emerald-700",
      secondary: "bg-gradient-to-r from-amber-500 to-yellow-500",
      secondaryLight: "bg-amber-50 text-amber-700",
      accent: "bg-gradient-to-r from-rose-500 to-pink-500",
      accentLight: "bg-rose-50 text-rose-700",
      neutral: "bg-slate-600",
      neutralLight: "bg-slate-100 text-slate-700",
      background: "bg-gradient-to-br from-slate-50 to-emerald-50/30",
      surface: "bg-white/90 backdrop-blur-sm",
      border: "border-slate-200/50",
      text: "text-slate-800",
      textMuted: "text-slate-600",
        success: "bg-green-500 hover:bg-green-600 text-white",
      warning: "bg-yellow-500 hover:bg-yellow-600 text-white",
    },
  },
  corporate: {
    name: "Blue",
    css: {
      primary: "bg-gradient-to-r from-blue-600 to-indigo-600",
      primaryLight: "bg-blue-50 text-blue-700",
      secondary: "bg-gradient-to-r from-slate-600 to-gray-600",
      secondaryLight: "bg-slate-50 text-slate-700",
      accent: "bg-gradient-to-r from-emerald-500 to-green-500",
      accentLight: "bg-emerald-50 text-emerald-700",
      neutral: "bg-slate-600",
      neutralLight: "bg-slate-100 text-slate-700",
      background: "bg-gradient-to-br from-slate-50 to-blue-50/20",
      surface: "bg-white/95 backdrop-blur-sm",
      border: "border-slate-200/60",
      text: "text-slate-800",
      textMuted: "text-slate-600",
           success: "bg-green-500 hover:bg-green-600 text-white",
      warning: "bg-yellow-500 hover:bg-yellow-600 text-white",
    },
  },
  minimal: {
    name: "Gray",
    css: {
      primary: "bg-gradient-to-r from-slate-700 to-slate-800",
      primaryLight: "bg-slate-100 text-slate-800",
      secondary: "bg-gradient-to-r from-gray-500 to-slate-500",
      secondaryLight: "bg-gray-50 text-gray-700",
      accent: "bg-gradient-to-r from-emerald-600 to-teal-600",
      accentLight: "bg-emerald-50 text-emerald-700",
      neutral: "bg-gray-600",
      neutralLight: "bg-gray-100 text-gray-700",
      background: "bg-gradient-to-br from-gray-50 to-slate-50",
      surface: "bg-white backdrop-blur-sm",
      border: "border-gray-200",
      text: "text-slate-800",
      textMuted: "text-slate-600",
           success: "bg-teal-500 hover:bg-teal-600 text-white",
      warning: "bg-amber-500 hover:bg-amber-600 text-white",
    },
  },
  warm: {
    name: "Warm",
    css: {
      primary: "bg-gradient-to-r from-amber-600 to-orange-600",
      primaryLight: "bg-amber-50 text-amber-800",
      secondary: "bg-gradient-to-r from-stone-600 to-neutral-600",
      secondaryLight: "bg-stone-50 text-stone-700",
      accent: "bg-gradient-to-r from-emerald-600 to-green-600",
      accentLight: "bg-emerald-50 text-emerald-700",
      neutral: "bg-stone-600",
      neutralLight: "bg-stone-100 text-stone-700",
      background: "bg-gradient-to-br from-stone-50 to-amber-50/20",
      surface: "bg-white/92 backdrop-blur-sm",
      border: "border-stone-200/60",
      text: "text-stone-800",
      textMuted: "text-stone-600",
          success: "bg-emerald-500 hover:bg-emerald-600 text-white",
      warning: "bg-orange-500 hover:bg-orange-600 text-white",
    },
  },
};

// 🎯 Mapping role → theme
const roleIdToTheme = {
  5: "corporate", // admin
  14: "corporate",
  15: "corporate",

  6: "minimal",
  7: "minimal",
  16: "minimal",
  17: "minimal",

  8: "warm",
  9: "warm",
  12: "warm",
  13: "warm",
  18: "warm",
  19: "warm",

  10: "nature",
  11: "nature",
  20: "nature",
  21: "nature",
};

// 🧠 Tự lấy theme theo token
function getThemeFromStorageOrRole() {
  const stored = localStorage.getItem("selectedTheme");
  if (stored && colorSchemes[stored]) return stored;

  try {
    const token = localStorage.getItem("token");
    const payload = JSON.parse(atob(token.split(".")[1]));
    return roleIdToTheme[payload.roleId] || "minimal";
  } catch {
    return "minimal";
  }
}

// ✅ 6. Context & Provider
export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [themeKey, setThemeKey] = useState(getThemeFromStorageOrRole());
  const scheme = colorSchemes[themeKey] || colorSchemes["minimal"];

  const handleSetTheme = (key) => {
    setThemeKey(key);
    localStorage.setItem("selectedTheme", key);
  };

  return (
    <ThemeContext.Provider
      value={{
        themeKey,
        setThemeKey: handleSetTheme,
        scheme,
        colorSchemes,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
