import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div>
      <nav className="bg-transparent sticky top-0 z-10 text-white font-semibold text-[18px] text-sm">
      <div className="flex justify-between items-center px-6 py-4 md:px-10">
        {/* Logo / Brand */}
        <div className="text-lg font-bold">KiranSrinivas</div>

        {/* Hamburger Icon (Mobile Only) */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="focus:outline-none cursor-pointer hover:bg-slate-700 transition-all duration-200 px-2 rounded-lg py-0.5"
            aria-label="Toggle Menu"
          >
            <i className="fas fa-bars text-2xl"></i>
          </button>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-lg">
          <li>
            <NavLink  to="/" className="hover:text-cyan-400 transition">Home</NavLink>
          </li>
          <li>
            <NavLink to="/Contact" className="hover:text-cyan-400 transition">Contact</NavLink>
          </li>
          <li>
            <NavLink to="/Projects" className="hover:text-cyan-400 transition">Projects</NavLink>
          </li>
          <li>
            <a
              href="https://github.com/jakirvk18"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl hover:text-cyan-400 transition"
            >
              <i className="fa-brands fa-github"></i>
            </a>
          </li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-6 pb-4 transition-all duration-300">
          <ul className="flex flex-col gap-4 text-lg">
            <li>
              <NavLink to="/" onClick={toggleMenu} className="block hover:text-cyan-400">Home</NavLink>
            </li>
            <li>
              <NavLink to="/Contact" onClick={toggleMenu} className="block hover:text-cyan-400">Contact</NavLink>
            </li>
            <li>
              <NavLink to="/Projects" onClick={toggleMenu} className="block hover:text-cyan-400">Projects</NavLink>
            </li>
            <li>
              <a
                href="https://github.com/jakirvk18"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl hover:text-cyan-400"
              >
                <i className="fa-brands fa-github"></i>
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
    </div>
  );
};

export default Header;
