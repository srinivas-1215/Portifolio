import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import '../pages/contact.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Contacts() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className='bg-[url("../public/images/bg1.jpg")] bg-cover bg-center text-white lg:h-165 py-0 my-0  px-4 sm:px-6 md:px-10 overflow-hidden '>
      <div
        className='flex flex-col md:flex-row items-start md:items-center justify-between gap-10'
        data-aos="fade-up"
      >
        <ul className='grid gap-3 text-sm sm:text-base'>
          <li className='font-bold text-2xl sm:text-3xl transition-transform duration-500 hover:scale-105 cursor-pointer'>
            Contact
          </li>
          <li className='flex items-center gap-2 hover:opacity-80 cursor-pointer'>
            <i className="fa-brands fa-linkedin text-lg sm:text-xl"></i>
            <span>kiransrinivas chinthaginjala</span>
          </li>
          <li className='flex items-center gap-2 hover:opacity-80 cursor-pointer'>
            <i className="fa-solid fa-envelope text-lg sm:text-xl"></i>
            <span>Kiransrinivas1912@gmail.com</span>
          </li>
          <li className='flex items-center gap-2 hover:opacity-80 cursor-pointer'>
            <i className="fa-brands fa-github text-lg sm:text-xl"></i>
            <span>kiransrinivas</span>
          </li>
        </ul>

        <ul
          className='flex flex-col items-start md:items-center gap-3 text-sm sm:text-base'
          data-aos="fade-left"
        >
          <li className='text-xl sm:text-2xl font-semibold transition-transform duration-500 hover:scale-110'>
            Portfolio
          </li>
          <li className='transition-transform duration-500 hover:translate-x-2 cursor-pointer'>Skills</li>
          <li className='transition-transform duration-500 hover:translate-x-2 cursor-pointer'>Projects</li>
          <li className='transition-transform duration-500 hover:translate-x-2 cursor-pointer'>Experience</li>
        </ul>
      </div>

      <div className='my-14 sm:my-16' data-aos="zoom-in">
        <div className='flex flex-col items-center gap-4 sm:gap-6'>
          <h1 className='cursor-pointer font-bitcount text-4xl sm:text-6xl md:text-8xl font-bold transition-all ease-in-out duration-500 font-["Bitcount Grid Double"] hover:tracking-wider text-center'>
             <NavLink to='/' >Kiran Srinivas</NavLink>
          </h1>
          <p className='text-xs sm:text-sm font-semibold opacity-75 text-center px-2'>
            Designed and developed by &copy; 2025 NZK team. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Contacts;
