import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaFolderOpen,
  FaPlus,
  FaCog,
  FaSignOutAlt,
  FaCode,
} from "react-icons/fa";

const Sidebar = () => {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: <FaHome />,
    },
    {
      name: "All Projects",
      path: "/admin/projects",
      icon: <FaFolderOpen />,
    },
    {
      name: "Create Project",
      path: "/admin/projects/create",
      icon: <FaPlus />,
    },
    {
      name: "Settings",
      path: "/admin/settings",
      icon: <FaCog />,
    },
  ];

  return (
    <aside className="w-50 min-h-screen bg-slate-950 text-white flex flex-col">
      {/* Sidebar Header */}
      <div className="px-6 py-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center">
            <FaCode className="text-xl" />
          </div>

          <div>
            <h2 className="text-lg font-bold">Admin Panel</h2>
            <p className="text-xs text-slate-400">Portfolio Management</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <p className="text-xs uppercase tracking-widest text-slate-500 mb-4 px-3">
          Main Menu
        </p>

        <div className="space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-rose-500 text-white shadow-lg shadow-rose-500/20"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm font-medium">{item.name}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-slate-800">
        <button
          type="button"
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition"
          onClick={() => {
            // Connect your logout function here
          }}
        >
          <FaSignOutAlt />
          <span className="text-sm font-medium">Logout</span>
        </button>

        <p className="text-xs text-slate-600 text-center mt-4">
          Admin Dashboard
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
