// AppLayout.jsx
"use client";
import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import { useTheme } from "../../config/useTheme";

export default function AppLayout() {
  const { scheme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={`min-h-screen flex flex-col ${scheme.css.border}`}>
      <div className="flex flex-1">
        {/* Sidebar desktop */}
        <div className="hidden md:block">
          <Sidebar
            collapsed={collapsed}
            onToggle={() => setCollapsed((p) => !p)}
          />
        </div>

        {/* Sidebar mobile */}
        {isSidebarOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            <Sidebar
              collapsed={false}
              onToggle={() => setIsSidebarOpen(false)}
            />
            <div
              className="flex-1 bg-black/40"
              onClick={() => setIsSidebarOpen(false)}
            />
          </div>
        )}

        {/* Main */}
        <div className="flex flex-col flex-1 min-h-screen">
          <Navbar
            onMenuClick={() => setIsSidebarOpen(true)}
            onToggleCollapse={() => setCollapsed((p) => !p)}
          />

          <main className={`flex-1 px-3 py-4 sm:px-6 ${scheme.css.background}`}>
            <Outlet />
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
