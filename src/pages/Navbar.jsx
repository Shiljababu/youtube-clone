import React, { useState } from "react";
import {FaBars, FaSearch, FaMicrophone, FaBell, FaUserCircle, FaPlus, FaArrowLeft,} from "react-icons/fa";
import youtubeLogo from "../assets/youtube.png";

const Navbar = ({ onToggleSidebar }) => {
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full flex items-center justify-between px-3 sm:px-5 py-2 bg-[#0f0f0f] text-white z-50">
      {/* --- MOBILE SEARCH MODE --- */}
      {showMobileSearch ? (
        <div className="flex items-center w-full gap-2">
          <button
            onClick={() => setShowMobileSearch(false)}
            className="p-2 rounded-full hover:bg-white/10"
          >
            <FaArrowLeft className="text-lg" />
          </button>

          <div className="flex items-center flex-1 bg-[#121212] border border-gray-600 rounded-full overflow-hidden">
            <input
              type="text"
              placeholder="Search"
              className="flex-1 px-4 py-1 bg-transparent outline-none text-sm"
            />
            <button className="px-4 py-2 bg-[#222] hover:bg-[#4d1f1f]">
              <FaSearch />
            </button>
          </div>
        </div>
      ) : (
        /* --- DEFAULT NAVBAR MODE --- */
        <>
          {/* LEFT SECTION */}
          <div className="flex items-center gap-3">
            <button
              onClick={onToggleSidebar}
              className="text-2xl p-2 rounded-full hover:bg-white/10"
            >
              <FaBars />
            </button>

            <div className="flex items-center gap-1 cursor-pointer">
              <img
                src={youtubeLogo}
                alt="YouTube"
                className="h-6 sm:h-7 w-auto"
              />
            </div>
          </div>

          {/* MIDDLE SECTION — DESKTOP SEARCH */}
          <div className="hidden sm:flex items-center bg-[#121212] border border-gray-600 rounded-full overflow-hidden max-w-xl w-full mx-4">
            <input
              type="text"
              placeholder="Search"
              className="w-full px-4 py-1 bg-transparent outline-none text-sm"
            />
            <button className="px-4 py-2 bg-[#222] hover:bg-[#333]">
              <FaSearch />
            </button>
          </div>

          {/* RIGHT SECTION */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Mobile Search Button */}
            <button
              onClick={() => setShowMobileSearch(true)}
              className="p-2 hover:bg-white/10 rounded-full sm:hidden"
            >
              <FaSearch />
            </button>

            {/* Mic Icon */}
            <button className="p-2 hover:bg-white/10 rounded-full">
              <FaMicrophone />
            </button>

            {/* Create Button (like YouTube) */}
            <button className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#272727] hover:bg-[#333]">
              <FaPlus />
              <span className="text-sm font-medium">Create</span>
            </button>

            {/* Notification Bell */}
            <button className="p-2 hover:bg-white/10 rounded-full">
              <FaBell />
            </button>

            {/* Profile Icon */}
            <FaUserCircle className="text-2xl cursor-pointer text-blue-400" />
          </div>
        </>
      )}
    </header>
  );
};

export default Navbar;
