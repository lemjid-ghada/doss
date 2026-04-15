import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "Reservation", path: "/reservation" },
    { name: "Contact", path: "/contact" },

  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <h1 className="text-2xl font-bold text-[#2d5016]">Savoria</h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`transition-colors duration-200 ${
                  isActive(link.path)
                    ? "text-[#2d5016] font-semibold"
                    : "text-gray-700 hover:text-[#2d5016]"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/reservation"
              className="bg-[#2d5016] text-white px-6 py-2.5 rounded-full hover:bg-[#234012] transition-colors duration-200"
            >
              Book a Table
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block py-3 transition-colors duration-200 ${
                  isActive(link.path)
                    ? "text-[#2d5016] font-semibold"
                    : "text-gray-700"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/reservation"
              onClick={() => setIsOpen(false)}
              className="block mt-2 bg-[#2d5016] text-white px-6 py-2.5 rounded-full text-center hover:bg-[#234012] transition-colors duration-200"
            >
              Book a Table
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
