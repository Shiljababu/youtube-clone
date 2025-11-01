import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "../components/Sidebar";
import Home from "../components/Home";

function LandingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* Navbar always visible */}
      <Navbar onToggleSidebar={toggleSidebar} />

      <div className="flex">
        {/* Sidebar controlled by toggle */}
        <Sidebar isOpen={sidebarOpen} />

        {/* Overlay only visible on small screens */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-30 md:hidden"
          ></div>
        )}

        {/* Main content */}
        <main
          className={`flex-1 p-4 transition-all duration-300 ${
            sidebarOpen ? "md:ml-56" : "md:ml-56"
          }`}
        >
          <Home />
        </main>
      </div>
    </div>
  );
}

export default LandingPage;
