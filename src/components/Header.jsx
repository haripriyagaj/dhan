// src/components/Header.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Searchpage from "../pages/Searchpage";
import logo from "../assets/logo.jpg";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSubMenu, setMobileSubMenu] = useState(null);

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-2 py-2 flex justify-between items-center">

          {/* Logo and Text */}
          <Link to="/" className="flex items-center pl-0 py-3">
            <img
              src={logo}
              alt="Dhanalakshmi Foundation"
              className="w-12 h-12 object-cover rounded-full"
            />
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gray-800">
                Dhanalakshmi
              </span>
              <span className="text-xs font-medium text-gray-500 -mt-1">
                Foundation
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-gray-700 font-medium">
            <Link to="/browse" className="hover:text-black transition">
              Browse Fundraisers
            </Link>

            {/* Raise Funds dropdown */}
            <div className="relative group">
              <button className="flex items-center hover:text-black transition outline-none">
                Raise Funds
                <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <ul className="absolute left-0 mt-2 w-40 bg-white shadow-lg rounded-md opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all z-20">
                <li>
                  <Link to="/fundraise/medical" className="block px-4 py-2 hover:bg-gray-100">
                    Medical
                  </Link>
                </li>
                <li>
                  <Link to="/fundraise/education" className="block px-4 py-2 hover:bg-gray-100">
                    Education
                  </Link>
                </li>
              </ul>
            </div>

            {/* Our Story dropdown */}
            <div className="relative group">
              <button className="flex items-center hover:text-black transition outline-none">
                Our Story
                <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <ul className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all z-20">
                <li>
                  <button onClick={() => handleScroll("what-we-do")} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                    What We Do
                  </button>
                </li>
                <li>
                  <button onClick={() => handleScroll("our-impact")} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                    Our Impact
                  </button>
                </li>
                <li>
                  <button onClick={() => handleScroll("our-roadmap")} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                    Our Roadmap
                  </button>
                </li>
              </ul>
            </div>

            {/* Search */}
            <button onClick={() => setSearchOpen(true)} className="flex items-center gap-1 hover:text-black transition">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" strokeWidth="2" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" strokeWidth="2" />
              </svg>
              <span className="ml-1 text-gray-700 font-medium">Search</span>
            </button>
          </nav>

          {/* Actions & Mobile Menu */}
          <div className="flex items-center space-x-4 md:space-x-6">
            <a href="/fundraiser" className="text-violet-600 font-bold border-2 border-violet-500 rounded px-4 py-1 hover:bg-violet-50 transition">
              Launch your Fundraiser
            </a>
            <Link to="/login" className="text-gray-700 hover:text-black transition">
              Sign In
            </Link>

            {/* Mobile Hamburger */}
            <button className="md:hidden flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-black hover:bg-gray-200 transition" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 shadow-md">
            {/* Browse */}
            <Link to="/browse" className="block px-6 py-3 text-gray-700 hover:bg-gray-100 transition">
              Browse Fundraisers
            </Link>

            {/* Raise Funds submenu */}
            <button onClick={() => setMobileSubMenu(mobileSubMenu === "raise" ? null : "raise")} className="w-full text-left px-6 py-3 text-gray-700 hover:bg-gray-100 transition flex justify-between">
              Raise Funds <span>{mobileSubMenu === "raise" ? "▲" : "▼"}</span>
            </button>
            {mobileSubMenu === "raise" && (
              <div className="pl-8">
                <Link to="/fundraise/medical" className="block px-4 py-2 text-gray-600 hover:bg-gray-100">Medical</Link>
                <Link to="/fundraise/education" className="block px-4 py-2 text-gray-600 hover:bg-gray-100">Education</Link>
              </div>
            )}

            {/* Our Story submenu */}
            <button onClick={() => setMobileSubMenu(mobileSubMenu === "story" ? null : "story")} className="w-full text-left px-6 py-3 text-gray-700 hover:bg-gray-100 transition flex justify-between">
              Our Story <span>{mobileSubMenu === "story" ? "▲" : "▼"}</span>
            </button>
            {mobileSubMenu === "story" && (
              <div className="pl-8">
                <button onClick={() => handleScroll("what-we-do")} className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-100">What We Do</button>
                <button onClick={() => handleScroll("our-impact")} className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-100">Our Impact</button>
                <button onClick={() => handleScroll("our-roadmap")} className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-100">Our Roadmap</button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Search Popup */}
      <Searchpage isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

export default Header;
