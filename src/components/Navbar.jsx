import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Calendar", href: "/calendar" },
  { name: "Tasks", href: "/tasks" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-white shadow-lg border-b-2 border-purple-200">
      <div className="h-16 sm:h-20 flex flex-row items-center px-4 sm:px-10 justify-between">
        <div className="flex justify-center items-center">
          <div className="text-purple-700 font-bold text-xl sm:text-2xl">
            TaskTracker
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6 justify-center">
          <nav className="flex space-x-6">
            {navLinks.map((link) => (
              <NavLink
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg transition-colors duration-200 ${
                    isActive
                      ? "bg-purple-600 text-white font-bold shadow-md"
                      : "text-purple-700 hover:bg-purple-100 font-medium"
                  }`
                }
                key={link.name}
                to={link.href}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-purple-700 p-2 hover:bg-purple-100 rounded-lg transition-colors"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-purple-200">
          <nav className="flex flex-col py-4 px-4 space-y-2">
            {navLinks.map((link) => (
              <NavLink
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg transition-colors duration-200 ${
                    isActive
                      ? "bg-purple-600 text-white font-bold shadow-md"
                      : "text-purple-700 hover:bg-purple-100 font-medium"
                  }`
                }
                key={link.name}
                to={link.href}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}

export default Navbar;