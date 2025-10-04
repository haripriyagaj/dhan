// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div>
            <h3 className="text-3xl font-bold mb-4 text-purple-500">Dhan</h3>
            <p className="text-gray-400">
              Crowdfunding platform for medical, personal, and creative causes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">How it Works</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">Pricing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xl font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">Medical</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">Education</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">Creative</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">Non-Profit</a></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-xl font-semibold mb-4">Contact Us</h4>
            <p className="text-gray-400">support@dhan.com</p>
            <p className="text-gray-400 mb-4">+91 98765 43210</p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-700 transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-400 hover:bg-sky-500 transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-500 hover:bg-pink-600 transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-700 hover:bg-blue-800 transition-colors">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500">
          <p>© 2023 Dhan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
