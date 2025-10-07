import { NavLink } from "react-router-dom";
import "../../../../stylesheet/Admin/sidebar.css";
import { FaHome, FaUsers, FaCog, FaServicestack } from "react-icons/fa";
import { MdMiscellaneousServices,MdAnalytics } from "react-icons/md";
import { useState } from "react";

export default function SideBar() {
    

  const navItems = [
    { path: "/admin", label: "Home", icon: <FaHome /> },
    { path: "/admin/user-details", label: "Users", icon: <FaUsers /> },
    { path: "/admin/settings", label: "Services", icon: <MdMiscellaneousServices /> },
    {path:'/admin/analytics', label:'Analytics', icon: <MdAnalytics />}
  ];

  return (
    <section className="min-h-screen bg-white w-16 sm:w-32 md:w-48 flex flex-col justify-items-center border mt-1">
      <aside className=" w-full md:w-1/4  pt-4 space-y-3">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path == '/admin'}
            className={({ isActive }) =>
              `sidebar-tile flex items-center justify-center gap-3 
               px-6 py-2 sm:px-2 md:px-20 w-full
               transition
              ${
                isActive
                  ? "bg-gray-100 text-black"
                  : "bg-white-50 hover:bg-gray-200"
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            {/* Hide label on mobile, show on md+ */}
            <span className="hidden md:inline  font-medium">{item.label}</span>
          </NavLink>
        ))}
      </aside>
    </section>
  );
}
