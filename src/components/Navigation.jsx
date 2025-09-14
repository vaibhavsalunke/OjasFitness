import React from "react";
import { Dumbbell, Menu, X } from "lucide-react";

const Navigation = ({ isMenuOpen, setIsMenuOpen }) => {
  return (
    <nav className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-sm z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Dumbbell className="w-8 h-8 text-red-500" />
            <span className="text-2xl font-bold">Ojas Fitness</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="hover:text-red-500 transition-colors">
              Home
            </a>
            <a
              href="#facilities"
              className="hover:text-red-500 transition-colors"
            >
              Facilities
            </a>
            <a href="#gallery" className="hover:text-red-500 transition-colors">
              Gallery
            </a>
            <a href="#about" className="hover:text-red-500 transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-red-500 transition-colors">
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="hover:text-red-500 transition-colors">
                Home
              </a>
              <a
                href="#facilities"
                className="hover:text-red-500 transition-colors"
              >
                Facilities
              </a>
              <a
                href="#gallery"
                className="hover:text-red-500 transition-colors"
              >
                Gallery
              </a>
              <a href="#about" className="hover:text-red-500 transition-colors">
                About
              </a>
              <a
                href="#contact"
                className="hover:text-red-500 transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
