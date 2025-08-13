import React, { useState } from 'react';
import logo from '../assets/logo.png';
import { FaBars, FaTimes } from 'react-icons/fa';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="w-full flex justify-between items-center px-4 sm:px-6 md:px-12 h-16 md:h-20  shadow-md fixed top-0 z-50 bg-blur-2 backdrop-blur-md">
      {/* Logo or Title */}
      <div className="text-lg sm:text-xl md:text-2xl font-bold text-white tracking-wide flex items-center">
        <img src={logo} alt="Logo" className="h-8 md:h-10 mr-2" />
        <span className='bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent pl-1 md:pl-2'>Md Saquib</span>
      </div>
      
      {/* Desktop Navigation Links */}
      <ul className="hidden md:flex space-x-6 lg:space-x-8">
        <li className="bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent hover:text-purple-400 transition-colors text-base font-bold lg:text-lg">
          <a href="#home">Home</a>
        </li>
        <li className="bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent hover:text-purple-400 transition-colors text-base font-bold lg:text-lg">
          <a href="#about">About</a>
        </li>
        <li className="bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent hover:text-purple-400 transition-colors text-base font-bold lg:text-lg">
          <a href="#skills">Skills</a>
        </li>
        <li className="bg-gradient-to-r from-fuchsia-500 to-cyan-500 bg-clip-text text-transparent hover:text-purple-400 transition-colors text-base font-bold lg:text-lg">
          <a href="#projects">Projects</a>
        </li>
      </ul>

      {/* Mobile Menu Button */}
      <button
        onClick={toggleMenu}
        className="md:hidden text-white text-xl p-2 hover:text-purple-400 transition-colors"
      >
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-slate-950 shadow-lg md:hidden">
          <ul className="flex flex-col space-y-0">
            <li className="border-b border-gray-700">
              <a href="#home" onClick={closeMenu} className="block px-6 py-4 text-white hover:text-purple-400 hover:bg-gray-800 transition-colors">
                Home
              </a>
            </li>
            <li className="border-b border-gray-700">
              <a href="#about" onClick={closeMenu} className="block px-6 py-4 text-white hover:text-purple-400 hover:bg-gray-800 transition-colors">
                About
              </a>
            </li>
            <li className="border-b border-gray-700">
              <a href="#skills" onClick={closeMenu} className="block px-6 py-4 text-white hover:text-purple-400 hover:bg-gray-800 transition-colors">
                Skills
              </a>
            </li>
            <li className="border-b border-gray-700">
              <a href="#projects" onClick={closeMenu} className="block px-6 py-4 text-white hover:text-purple-400 hover:bg-gray-800 transition-colors">
                Projects
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;