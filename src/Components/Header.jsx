import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ✅ Correct way to import images in React (inside /src/images/)
import adminImg from "../images/hacker.png";
import logo from "../images/542313.png";
import { Moon, Sun, Bell, MessageSquare, ChevronDown, ChevronUp, User, Settings, LifeBuoy , LogOut  } from "lucide-react";
// 👆 Import these icons at the top of your file

import EditProfileModal from "../Components/EditProfileModal";


export default function Header() {
  const [darkMode, setDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
 const [showEditProfile, setShowEditProfile] = useState(false);



  const notifications = [
    "New user signed up",
    "Order #2045 shipped",
    "Backup completed",
    "Payment received",
    "Server reboot successful",
  ];

  const messages = [
    "New report ready",
    "Message from Admin",
    "Server stable",
    "Performance report available",
  ];

  // Toggle dark/light mode
  const toggleTheme = useCallback(() => {
    setDarkMode((prev) => !prev);
    document.documentElement.classList.toggle("dark");
  }, []);

  // logout handler
  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    window.location.href = "/login";
  };


  return (

    

    
    <header className="sticky top-0 z-30 bg-white dark:bg-gray-900 shadow-sm">
      <div className="flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        {/* ✅ Left Section - Logo + Title */}
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="Logo"
            width={150}
            height={150}
            className="rounded-md"
          />
          
        </div>

        {/* ✅ Right Section */}
        <div className="flex items-center gap-4">
          {/* Messages */}
          <div className="relative">
            <button
              onClick={() => {
                setShowMessages((p) => !p);
                setShowNotifications(false);
              }}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
              <MessageSquare
                size={18}
                className="text-gray-700 dark:text-gray-200"
              />
            </button>
            <AnimatePresence>
              {showMessages && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-80 bg-white dark:bg-white-600 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700 z-50"
                >
                  <div className="px-4 py-2 border-b text-sm font-semibold">
                    Messages
                  </div>
                  {messages.map((m, i) => (
                    <div
                      key={i}
                      className="px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      {m}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications((p) => !p);
                setShowMessages(false);
              }}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
              <Bell size={18} className="text-gray-700 dark:text-gray-200" />
            </button>
            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-80 bg-white dark:bg-white-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700 z-50"
                >
                  <div className="px-4 py-2 border-b text-sm font-semibold">
                    Notifications
                  </div>
                  {notifications.map((n, i) => (
                    <div
                      key={i}
                      className="px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      {n}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {darkMode ? (
              <Sun size={18} className="text-yellow-400" />
            ) : (
              <Moon size={18} className="text-gray-700" />
            )}
          </button>

          {/* Profile Dropdown
          <div className="relative">
            <button
              onClick={() => setProfileOpen((p) => !p)}
              className="flex items-center gap-2"
            >
              <img
                src={adminImg}
                alt="Profile"
                width={32}
                height={32}
                className="rounded-full"
              />
              <div className="hidden md:block text-left">
                <div className="text-sm font-medium text-gray-800 dark:text-gray-100">
                  Admin
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  admin@gmail.com
                </div>
              </div>
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-56 bg-white dark:bg-white-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700 z-50"
                >
                  <div className="px-4 py-3 border-b">
                    <div className="font-semibold">Admin</div>
                    <div className="text-xs text-gray-500">
                      admin@gmail.com
                    </div>
                  </div>
                  <div className="py-1">
                    <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">
                      Edit profile
                    </button>
                    <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">
                      Account settings
                    </button>
                    <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700">
                      Support
                    </button>
                  </div>
                  <div className="border-t">
                    <button className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700">
                      Sign out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div> */}

          <div className="relative">
            {/* Profile Button */}
            <button
              onClick={() => setProfileOpen((p) => !p)}
              className="flex items-center gap-2 focus:outline-none"
            >
              {/* Admin Image */}
              <img
                src={adminImg}
                alt="Profile"
                width={32}
                height={32}
                className="rounded-full border border-gray-300 dark:border-gray-600"
              />

              {/* Admin Info */}
              <div className="hidden md:block text-left">
                <div className="text-sm font-medium text-gray-800 dark:text-gray-100">
                  Admin
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  admin@gmail.com
                </div>
              </div>

              {/* Toggle Icon */}
              {profileOpen ? (
                <ChevronUp size={18} className="text-gray-600 dark:text-gray-300" />
              ) : (
                <ChevronDown size={18} className="text-gray-600 dark:text-gray-300" />
              )}
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700 z-50"
                >
                  <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                    <div className="font-semibold text-gray-800 dark:text-gray-100">Admin</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      admin@gmail.com
                    </div>
                  </div>

              
                    <div className="py-1">
                      {/* Edit Profile */}
                      {/* <button className="w-full flex items-center gap-3 text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200">
                        <User size={16} className="text-gray-500 dark:text-gray-400" />
                        Edit profile
                      </button> */}

                     <button
                      onClick={() => setShowEditProfile(true)}
                      className="w-full flex items-center gap-3 text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
                    >
                      <User size={16} className="text-gray-500 dark:text-gray-400" />
                      Edit profile
                    </button>



                      {/* Account Settings */}
                      <button className="w-full flex items-center gap-3 text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200">
                        <Settings size={16} className="text-gray-500 dark:text-gray-400" />
                        Account settings
                      </button>

                      {/* Support */}
                      <button className="w-full flex items-center gap-3 text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200">
                        <LifeBuoy size={16} className="text-gray-500 dark:text-gray-400" />
                        Support
                      </button>
                    </div>


                  <div className="border-t border-gray-200 dark:border-gray-700">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 text-left px-4 py-2 text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <LogOut size={16} className="text-red-500" />
                      Sign out
                    </button>
                  </div>
                  
                </motion.div>
              )}
            </AnimatePresence>
          </div>   
        </div>
        
                    <EditProfileModal
                      isOpen={showEditProfile}
                      onClose={() => setShowEditProfile(false)}
                    />
      </div>

    </header>

    
  );
}
