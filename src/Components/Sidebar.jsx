import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Info,
  Briefcase,
  Image,
  ShoppingBag,
  Users,
  Mail,
  // FileText,
  // Table,
  MessageCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export default function Sidebar() {
  const [openMenus, setOpenMenus] = useState({});
  const navigate = useNavigate();

  const toggleMenu = (menu) => {
    setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  // MAIN MENU LIST
  const menuItems = [
    { icon: <LayoutDashboard size={18} />, label: "Home" },
    { icon: <Info size={18} />, label: "About" },
    { icon: <Briefcase size={18} />, label: "Services" },
    { icon: <Image size={18} />, label: "Portfolio" },
    { icon: <ShoppingBag size={18} />, label: "Product" },
    { icon: <Users size={18} />, label: "Career" },
    { icon: <Mail size={18} />, label: "Contact" },
    // { icon: <Table size={18} />, label: "Tables" },
    // { icon: <FileText size={18} />, label: "Pages" },
  ];

  // SUBMENUS FOR EACH PAGE
  const subMenus = {
    Home: [
      
      { label: "Home Manage ", path: "/home/manage" },
    ],

      About: [
      { label: "About Manage", path: "/about/mange" },
  
    ],
    
    Services: [
      { label: " Services Manage", path: "/services/manage" },
   
    ],

    Portfolio: [
      { label: "Projects Manage ", path: "/portfolio/manage" },
    ],

    Product: [
      { label: "Product List", path: "/product/list" },
    ],

    Career: [
      { label: "Job List", path: "/career/list" },
    ],
     Contact: [
      { label: "Contact Us", path: "/contact/list" },
    ],
  };

  return (
    <aside className="w-56 bg-white border-r dark:bg-gray-900 dark:border-gray-700 flex flex-col p-4">

      {/* Logo */}
      <div className="flex justify-center items-center gap-0 mb-8 pt-4">
        <div className="w-8 h-8 bg-blue-600 rounded-s-md flex items-center justify-center text-white font-bold">
          <span className="text-sm">Zn</span>
        </div>
        <div className="w-16 h-8 bg-red-600 rounded-e-md flex items-center justify-center text-white font-bold">
          <span>Admin</span>
        </div>
      </div>

      {/* Menu Title */}
      <div className="text-xs text-center text-gray-500 uppercase mb-3 tracking-wide">
        Menu
      </div>

      {/* Menu Items */}
      <nav className="flex-1 space-y-1">
        {menuItems.map((item, index) => (
          <div key={index}>

            {/* MAIN BUTTON */}
            <button
              onClick={() => toggleMenu(item.label)}
              className="flex items-center justify-between w-full px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800 rounded-md transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <span>{item.label}</span>
              </div>

              {subMenus[item.label] && (
                openMenus[item.label] ? <ChevronUp size={16} /> : <ChevronDown size={16} />
              )}
            </button>

            {/* SUBMENU */}
            {openMenus[item.label] && subMenus[item.label] && (
              <div className="pl-10 pr-3 py-2 text-sm text-gray-600 dark:text-gray-300 space-y-2">
                {subMenus[item.label].map((sub, index) => (
                  <button
                    key={index}
                    onClick={() => navigate(sub.path)}
                    className="block w-full text-left hover:text-blue-500 transition"
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Support Section */}
      <div className="mt-6 text-center text-gray-500 uppercase mb-2 tracking-wide">
        Support
      </div>

      <button className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800 rounded-md transition-all duration-200">
        <MessageCircle size={18} /> Chat
      </button>

    </aside>
  );
}
