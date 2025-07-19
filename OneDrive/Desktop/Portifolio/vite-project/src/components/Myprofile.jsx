import React from 'react'

import Card3D from '../components/3d card/Card3d.jsx';
import EdBack from './Edback/EdBack.jsx';



const Myprofile = () => {
  return (
    <div className="bg-black w-full min-h-screen">
      <div className="relative mx-2 sm:mx-4 md:mx-10 lg:mx-20 min-h-[60vh] flex items-center justify-center rounded-lg overflow-hidden">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover "
          src="/Myvideo/video.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-black/80 rounded-lg z-10"></div>
        <div className="relative w-full z-20">
          <div className="flex flex-col lg:flex-row items-center text-white gap-8 md:gap-16 lg:gap-24 xl:gap-32 2xl:gap-40 px-2 sm:px-4 md:px-8 lg:px-12 xl:px-20">
            <div className="flex items-center justify-center w-full lg:w-auto mb-8 lg:mb-0">
              <Card3D />
            </div>
            <div className="grid flex-1 gap-2 text-wrap text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bitcount max-w-xl">
              <h1 className="font-bold text-cyan-400">Hello</h1>
              <h1 className="font-bold">I am Kiran Srinivas</h1>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-normal mt-2">I am a passionate and driven individual with a keen interest in exploring creative and technical challenges. With a mindset rooted in innovation and continuous learning, I enjoy working on projects that push boundaries and bring fresh perspectives to problem-solving. I believe that curiosity, resilience, and adaptability are key traits that shape not only great professionals but also impactful individuals in today’s ever-evolving world.</p>
            </div>
          </div>
        </div>
      </div>
      {/* Education Section */}
      <div className="bg-black flex items-center font-bitcount justify-center relative flex-1 my-10 px-2 sm:px-4 md:px-8 lg:px-20">
        <h1 className="hover:tracking-wider transition-all duration-500 font-semibold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl text-center">Education Background</h1>
      </div>
      <div className="bg-black my-10 mx-20 sm:my-16 md:my-20 relative  sm:mx-4 md:mx-10 lg:mx-20 text-white">
       <EdBack />
      </div>

      <div>
        
      </div>
    </div>
  );
}

export default Myprofile
