"use client";

import {
  Bell,
  LogOut,
  User,
  ChevronDown,
  Palette,
  Check,
  Menu,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useTheme } from "../../config/useTheme";
import { colorSchemes } from "../../config/ThemeContext";
import { useTranslation } from "react-i18next";

export default function Navbar({ onMenuClick }) {
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const { themeKey: currentTheme, setThemeKey: setCurrentTheme } = useTheme();
  const { t, i18n } = useTranslation();

  const userDropdownRef = useRef();
  const themeDropdownRef = useRef();
  const langDropdownRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
      }
      if (themeDropdownRef.current && !themeDropdownRef.current.contains(e.target)) {
        setThemeDropdownOpen(false);
      }
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const handleThemeChange = (themeKey) => {
    setCurrentTheme(themeKey);
    setThemeDropdownOpen(false);
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setLangDropdownOpen(false);
  };

  const descriptions = {
    nature: "Soothing and friendly",
    corporate: "Professional and trustworthy",
    minimal: "Minimal and focused",
    warm: "Warm and comfortable",
  };

  const getPreviewColors = (scheme) => [
    scheme.css.primary,
    scheme.css.secondary,
    scheme.css.accent,
  ];

  const currentLangLabel = {
    vi: "Tiếng Việt",
    en: "English",
  }[i18n.language] || i18n.language;

  return (
    <header className="h-12 bg-white/95 backdrop-blur-sm border-b border-slate-200/50 px-3 sm:px-5 flex items-center justify-between shadow-sm z-10 relative text-xs sm:text-sm">
      <div className="flex items-center gap-3">
        <button
          className="block md:hidden text-slate-700 hover:text-slate-900"
          onClick={onMenuClick}
        >
          <Menu className="h-4 h-4" />
        </button>
        <div className="font-semibold text-slate-800 text-sm sm:text-base">
          {t("welcome", "Welcome back 👋")}
        </div>
        <div className="hidden md:block text-xs sm:text-sm text-slate-500">
          {t("haveProductiveDay", "Have a productive day!")}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Language Selector */}
        <div className="relative" ref={langDropdownRef}>
          <button
            onClick={() => setLangDropdownOpen(prev => !prev)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-slate-600 hover:text-slate-800 hover:bg-slate-100/80 rounded-lg border border-slate-200/50"
          >
            🌐
            <span className="hidden sm:block font-medium">{currentLangLabel}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${langDropdownOpen ? "rotate-180" : ""}`} />
          </button>
          <div className={`absolute right-0 top-full mt-1.5 w-36 bg-white rounded-lg shadow-lg border border-slate-200/50 z-50 ${langDropdownOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible pointer-events-none"}`}>
            <button onClick={() => changeLanguage("en")} className="w-full px-3 py-1.5 hover:bg-slate-100 flex items-center gap-2">
              🇬🇧 English
            </button>
            <button onClick={() => changeLanguage("vi")} className="w-full px-3 py-1.5 hover:bg-slate-100 flex items-center gap-2">
              🇻🇳 Tiếng Việt
            </button>
          </div>
        </div>

        {/* Theme Selector */}
        <div className="relative" ref={themeDropdownRef}>
          <button
            onClick={() => setThemeDropdownOpen(prev => !prev)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-slate-600 hover:text-slate-800 hover:bg-slate-100/80 rounded-lg border border-slate-200/50"
          >
            <Palette className="w-4 h-4" />
            <span className="hidden sm:block font-medium">{colorSchemes[currentTheme]?.name}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${themeDropdownOpen ? "rotate-180" : ""}`} />
          </button>
          <div className={`absolute right-0 top-full mt-1.5 w-64 bg-white rounded-xl shadow-xl border border-slate-200/50 z-50 ${themeDropdownOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible pointer-events-none"}`}>
            <div className="p-3">
              <div className="flex items-center gap-2 mb-3">
                <Palette className="w-4 h-4 text-slate-600" />
                <h3 className="font-semibold text-slate-800 text-sm">{t("chooseTheme", "Choose Theme")}</h3>
              </div>
              <div className="space-y-1.5">
                {Object.entries(colorSchemes).map(([key, scheme]) => (
                  <button
                    key={key}
                    onClick={() => handleThemeChange(key)}
                    className={`w-full p-2.5 rounded-lg border text-left flex items-center justify-between ${currentTheme === key ? "border-emerald-500 bg-emerald-50/50" : "border-slate-200/50 hover:border-slate-300/50 hover:bg-slate-50/50"}`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex gap-0.5">
                        {getPreviewColors(scheme).map((bgClass, index) => (
                          <div key={index} className={`w-3.5 h-3.5 rounded-full border border-white shadow-sm ${bgClass}`} />
                        ))}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800 text-xs sm:text-sm">{scheme.name}</p>
                        <p className="text-[11px] text-slate-500">{descriptions[key]}</p>
                      </div>
                    </div>
                    {currentTheme === key && <Check className="w-4 h-4 text-emerald-600" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Notification */}
        <button className="relative p-1.5 text-slate-600 hover:text-slate-800 hover:bg-slate-100/80 rounded-lg border border-slate-200/50">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">3</span>
        </button>

        {/* User Dropdown */}
        <div className="relative" ref={userDropdownRef}>
          <button
            onClick={() => setUserDropdownOpen(prev => !prev)}
            className="flex items-center gap-2 px-2.5 py-1.5 text-slate-700 hover:text-slate-800 hover:bg-slate-100/80 rounded-lg border border-slate-200/50"
          >
            <div className="w-7 h-7 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center text-white font-semibold text-xs">A</div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-medium">{t("adminUser")}</p>
              <p className="text-[11px] text-slate-500">{t("administrator")}</p>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${userDropdownOpen ? "rotate-180" : ""}`} />
          </button>
          <div className={`absolute right-0 top-full mt-1.5 w-48 bg-white rounded-lg shadow-xl border border-slate-200/50 z-50 ${userDropdownOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible pointer-events-none"}`}>
            <div className="p-2">
              <div className="px-2 py-2 border-b border-slate-200/50 mb-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center text-white font-semibold text-xs">A</div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{t("adminUser")}</p>
                    <p className="text-[11px] text-slate-500">admin@company.com</p>
                  </div>
                </div>
              </div>
              <div className="space-y-1">
                <button className="w-full flex items-center gap-2 px-2 py-1.5 text-slate-700 hover:bg-slate-100 rounded-lg text-left">
                  <User className="w-4 h-4" /><span className="text-xs font-medium">{t("profileSettings")}</span>
                </button>
                <button className="w-full flex items-center gap-2 px-2 py-1.5 text-slate-700 hover:bg-slate-100 rounded-lg text-left">
                  <span className="w-4 h-4">🔑</span>
                  <span className="text-xs font-medium">{t("changePassword")}</span>
                </button>
                <div className="border-t border-slate-200/50 my-1" />
                <button onClick={handleLogout} className="w-full flex items-center gap-2 px-2 py-1.5 text-red-600 hover:bg-red-50 rounded-lg text-left">
                  <LogOut className="w-4 h-4" /><span className="text-xs font-medium">{t("signOut")}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
