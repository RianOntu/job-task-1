import React from "react";
import { FaFacebook, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-10 w-[100%] ">
      <div className="md:max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-2">
        {/* Logo + Socials */}
        <div>
          <h2 className="text-xl font-bold mb-4 ">Business Logo</h2>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-600">
              <FaFacebook size={20} />
            </a>
            <a href="#" className="hover:text-blue-400">
              <FaTwitter size={20} />
            </a>
            <a href="#" className="hover:text-blue-700">
              <FaLinkedin size={20} />
            </a>
            <a href="#" className="hover:text-pink-500">
              <FaInstagram size={20} />
            </a>
          </div>
        </div>

        {/* Our Services */}
        <div>
          <h3 className="font-semibold mb-4">Our Services</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-600">Plumbing</a></li>
            <li><a href="#" className="hover:text-blue-600">Drainage</a></li>
            <li><a href="#" className="hover:text-blue-600">Bathrooms</a></li>
            <li><a href="#" className="hover:text-blue-600">Commercial</a></li>
          </ul>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="font-semibold mb-4">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
            <li><a href="#" className="hover:text-blue-600">Updates</a></li>
            <li><a href="#" className="hover:text-blue-600">About Us</a></li>
            <li><a href="#" className="hover:text-blue-600">Rates</a></li>
            <li><a href="#" className="hover:text-blue-600">Customer Services</a></li>
            <li><a href="#" className="hover:text-blue-600">Locations</a></li>
            <li><a href="#" className="hover:text-blue-600">Sitemap</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold mb-4">Contact Info</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2 ">
              <FaMapMarkerAlt className="text-blue-600 mt-1" />
              <span>1 Sail Street, London, SE11 6NQ</span>
            </li>
            <li className="flex items-center gap-2  ">
              <FaEnvelope className="text-blue-600" />
              <a href="mailto:enquiries@PlumbingPros.com" className="hover:text-blue-600 break-words w-[132px]">
                enquiries@PlumbingPros.com
              </a>
            </li>
            <li className="flex items-center gap-2 ">
              <FaPhone className="text-blue-600" />
              <a href="tel:02045276474" className="hover:text-blue-600">
                020 4527 6474
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 mt-10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>© Plumbing Pros. All Rights Reserved</p>
        <p className="mt-2 md:mt-0">Website by JH Adventure And Creative</p>
      </div>
    </footer>
  );
};

export default Footer;
