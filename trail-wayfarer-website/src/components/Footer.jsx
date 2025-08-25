import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-indigo-900 text-white pt-16 pb-8 px-10">
      <div className="max-w-7xl mx-auto">
        {/* Top section with columns */}
        <div className="flex flex-wrap justify-between gap-8 mb-12">
          
          {/* Column 1: Logo and Contact Info */}
          <div className="flex-1 min-w-[250px]">
            <h2 className="text-2xl font-bold mb-4">trail wayfarer</h2>
            <p className="text-gray-300 mb-2">123 Travel Lane, Pune, MH, India</p>
            <p className="text-gray-300 mb-2">Email: contact@trailwayfarer.com</p>
            <p className="text-gray-300">Phone: +91 12345 67890</p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex-1 min-w-[150px]">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-300 hover:text-white">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Terms & Conditions</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Column 3: Social Media */}
          <div className="flex-1 min-w-[150px]">
            <h3 className="text-lg font-semibold mb-4">Follow Us On</h3>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-300 hover:text-white"><Facebook size={24} /></a>
              <a href="#" className="text-gray-300 hover:text-white"><Instagram size={24} /></a>
              <a href="#" className="text-gray-300 hover:text-white"><Twitter size={24} /></a>
              <a href="#" className="text-gray-300 hover:text-white"><Youtube size={24} /></a>
            </div>
          </div>
        </div>

        {/* Bottom section with copyright */}
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Trail Wayfarer. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;