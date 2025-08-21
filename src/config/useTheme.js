// src/hooks/useTheme.js
import { useContext } from "react";
import { ThemeContext } from "../config/ThemeContext.jsx";

// ✅ Custom hook chỉ đọc context
export function useTheme() {
  return useContext(ThemeContext);
}
