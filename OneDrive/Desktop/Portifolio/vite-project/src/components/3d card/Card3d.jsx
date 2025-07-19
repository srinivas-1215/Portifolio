import React from 'react';
import Srinu from './Srinu.jpg';


const Card3d = () => {
  return (
    <div className="flex justify-center items-center h-screen perspective-1000">
      <div
        className="card-3d relative flex justify-center h-[600px] w-[360px] border-4 border-black rounded-2xl cursor-pointer transform-style-3d transition-transform duration-500 ease-in-out bg-cover bg-center"
        style={{ backgroundImage: `url(${Srinu})` }}
      >
        {/* Top Bar */}
        <span className="absolute top-2 w-20 h-2 bg-black rounded-br-xl rounded-bl-xl"></span>

        {/* Right Buttons */}
        <span className="absolute -right-2 top-14 border-4 border-black h-7 w-2 rounded-md bg-white"></span>
        <span className="absolute -right-2 bottom-36 border-4 border-black h-10 w-2 rounded-md bg-white"></span>

        {/* Social Media Buttons */}
        <div className="absolute bottom-4 right-4 flex gap-3 z-10">
          {/* Facebook */}
          <a
            href="#"
            className="w-8 h-8 bg-white rounded-full grid place-content-center shadow-md hover:bg-black transition"
          >
            <svg
              className="w-4 h-4 fill-[#00894d] hover:fill-white"
              viewBox="0 0 320 512"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M279.14 288l14.22-92.66h-88.91V127.22..." />
            </svg>
          </a>

          {/* Twitter */}
          <a
            href="#"
            className="w-8 h-8 bg-white rounded-full grid place-content-center shadow-md hover:bg-black transition"
          >
            <svg
              className="w-4 h-4 fill-[#00894d] hover:fill-white"
              viewBox="0 0 512 512"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M459.4 151.7c.3 4.5.3 9.1..." />
            </svg>
          </a>

          {/* YouTube */}
          <a
            href="#"
            className=" w-8 h-8 bg-white rounded-full grid place-content-center shadow-md hover:bg-black transition"
          >
            <svg
              className="w-4 h-4 fill-[#00894d] hover:fill-white"
              viewBox="0 0 576 512"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M549.7 124.1c-6.3-23.8-24.9..." />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Card3d;
