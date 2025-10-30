"use client"

import React, { useState } from 'react';
import Image from 'next/image';
import logo from "@/assets/images/cliquo_logo.png";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white fixed top-0 left-0 right-0 z-50 shadow-sm">
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto relative">
       
        <div className="flex items-center gap-2">
          <Image 
            src={logo} 
            alt="Company Logo" 
            width={40} 
            height={40}
            className="h-10 w-10"
          />
          <p className="text-black text-2xl font-bold">Cliquo</p>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <a href="#about" className="text-black hover:text-blue-600 transition-colors duration-200">
            About
          </a>
          <a href="#services" className="text-black hover:text-blue-600 transition-colors duration-200">
            Services
          </a>
          <a href="#pricing" className="text-black hover:text-blue-600 transition-colors duration-200">
            Prices
          </a>
          <a href="#company" className="text-black hover:text-blue-600 transition-colors duration-200">
            Company
          </a>
          <a href="#blog" className="text-black hover:text-blue-600 transition-colors duration-200">
            Blog
          </a>
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <button className="text-black border border-gray-300 px-6 py-2 rounded-full hover:bg-gray-50 transition-all duration-200">
            Sign in
          </button>
          <button className="bg-[#0077B6] text-white px-6 py-2 rounded-full hover:bg-[#005a8c] transition-all duration-200 font-medium">
            Register
          </button>
        </div>

   
        <button 
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>

      
        <div className={`md:hidden absolute top-full right-6 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden transition-all duration-300 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
          <div className="py-2 px-4 space-y-1 w-40">
            <a 
              href="#about" 
              className="block text-black text-sm hover:text-blue-600 transition-colors duration-200 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </a>
            <a 
              href="#services" 
              className="block text-black text-sm hover:text-blue-600 transition-colors duration-200 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </a>
            <a 
              href="#pricing" 
              className="block text-black text-sm hover:text-blue-600 transition-colors duration-200 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Prices
            </a>
            <a 
              href="#company" 
              className="block text-black text-sm hover:text-blue-600 transition-colors duration-200 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Company
            </a>
            <a 
              href="#blog" 
              className="block text-black text-sm hover:text-blue-600 transition-colors duration-200 py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Blog
            </a>
            <div className="flex flex-col gap-2 pt-2 border-t border-gray-200 mt-2">
              <button className="text-black text-sm border border-gray-300 px-4 py-1.5 rounded-full hover:bg-gray-50 transition-all duration-200 w-full">
                Sign in
              </button>
              <button className="bg-[#0077B6] text-white text-sm px-4 py-1.5 rounded-full hover:bg-[#005a8c] transition-all duration-200 font-medium w-full">
                Register
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}