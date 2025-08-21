// Sidebar.jsx
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { ChevronDown, ChevronRight, ChevronLeft, BarChart3, Users, Settings, Shield } from "lucide-react";

const links = [
  { label: "Dashboard", to: "/dashboard", icon: <BarChart3 className="w-4 h-4" /> },
  {
    label: "Users",
    icon: <Users className="w-4 h-4" />,
    children: [
      { label: "All Users", to: "/employees" },
      { label: "Add User", to: "/users/add" },
    ],
  },
  { label: "Settings", to: "/settings", icon: <Settings className="w-4 h-4" /> },
  {
    label: "Roles",
    icon: <Shield className="w-4 h-4" />,
    children: [
      { label: "Roles", to: "/roles" },
      { label: "Permissions", to: "/permissions" },
    ],
  },
];
export default function Sidebar({ collapsed, onToggle, density = "compact" }) {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState({});

  const toggleSubMenu = (label) => setOpenMenus((p) => ({ ...p, [label]: !p[label] }));
  const isActive = (path) => location.pathname === path;

  return (
<aside
  className={`
    h-screen bg-white border-r transition-all duration-200 text-xs
    ${collapsed 
      ? "w-12 sm:w-14"   // nhỏ gọn khi collapse
      : "w-40 sm:w-48"}  // sidebar mở cũng nhỏ hơn
  `}
>
  {/* Header Sidebar */}
  <div className="h-12 flex items-center justify-between px-2 border-b">
    {!collapsed && (
      <Link to="/" className="text-xs font-bold text-orange-600 truncate">
        Sadesa ERP
      </Link>
    )}
    <button
      onClick={onToggle}
      className="text-gray-500 hover:text-gray-700 p-1"
    >
      {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
    </button>
  </div>

  {/* Navigation */}
  <nav className="flex-1 p-1 space-y-1 overflow-auto text-xs">
    {links.map((link) =>
      link.children ? (
        <div key={link.label}>
          <button
            onClick={() => toggleSubMenu(link.label)}
            className={`
              flex items-center w-full px-2 py-1.5 rounded-md font-medium transition justify-between
              ${openMenus[link.label] ? "bg-orange-50" : "hover:bg-gray-50"}
            `}
            title={collapsed ? link.label : undefined}
          >
            <div className="flex items-center gap-2">
              <div className="w-4">{link.icon}</div>
              {!collapsed && <span className="truncate">{link.label}</span>}
            </div>
            {!collapsed &&
              (openMenus[link.label] ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronRight className="w-3 h-3" />
              ))}
          </button>

          {!collapsed && openMenus[link.label] && (
            <div className="ml-5 mt-1 space-y-1">
              {link.children.map((child) => (
                <Link
                  key={child.to}
                  to={child.to}
                  className={`
                    block px-2 py-1.5 rounded-md text-xs font-medium
                    ${isActive(child.to)
                      ? "bg-orange-100 text-orange-700"
                      : "text-gray-600 hover:bg-gray-50"}
                  `}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      ) : (
        <Link
          key={link.to}
          to={link.to}
          className={`
            flex items-center px-2 py-1.5 rounded-md font-medium transition
            ${isActive(link.to)
              ? "bg-orange-100 text-orange-700"
              : "hover:bg-gray-50 text-gray-700"}
          `}
          title={collapsed ? link.label : undefined}
        >
          <div className="flex items-center gap-2 w-full">
            <div className="w-4">{link.icon}</div>
            {!collapsed && <span className="truncate">{link.label}</span>}
          </div>
        </Link>
      )
    )}
  </nav>
</aside>

  );
}
