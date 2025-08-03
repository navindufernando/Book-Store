import React from 'react'
import footerLogo from "../assets/footer-logo.png"
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa"

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-800 to-gray-900 text-gray-100 py-12 px-6 transition-colors duration-300">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="md:w-1/2 w-full flex flex-col items-center md:items-start">
          <img src={footerLogo} alt="Logo" className="mb-6 w-40 transition-transform duration-300 hover:scale-105" />
          <ul className="flex flex-col md:flex-row gap-6 text-sm font-medium">
            <li><a href="#home" className="hover:text-amber-400 transition-colors duration-200">Home</a></li>
            <li><a href="#services" className="hover:text-amber-400 transition-colors duration-200">Services</a></li>
            <li><a href="#about" className="hover:text-amber-400 transition-colors duration-200">About Us</a></li>
            <li><a href="#contact" className="hover:text-amber-400 transition-colors duration-200">Contact</a></li>
          </ul>
        </div>

        <div className="md:w-1/2 w-full flex flex-col items-center md:items-end">
          <p className="mb-4 text-center md:text-right text-gray-300 font-light">
            Subscribe to our newsletter for the latest updates, news, and exclusive offers!
          </p>
          <div className="flex w-full max-w-md">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-l-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all duration-200"
            />
            <button className="bg-amber-400 text-gray-900 px-6 py-2 rounded-r-lg font-semibold hover:bg-amber-500 transition-colors duration-200">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center mt-10 border-t border-gray-700 pt-6">
        <ul className="flex gap-6 text-sm font-medium">
          <li><a href="#privacy" className="hover:text-amber-400 transition-colors duration-200">Privacy Policy</a></li>
          <li><a href="#terms" className="hover:text-amber-400 transition-colors duration-200">Terms of Service</a></li>
        </ul>

        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors duration-200">
            <FaFacebook size={24} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors duration-200">
            <FaTwitter size={24} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors duration-200">
            <FaInstagram size={24} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer