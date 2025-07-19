import React from 'react'
import Srinu from '../3d card/Srinu.jpg'
const EdBack = () => {
  return (
    <div>
       <div className="bg-black grid grid-cols-1 gap-6">
          <div className="flex flex-col md:flex-row flex-1  justify-between items-center gap-6 md:gap-8 py-10 md:py-16 px-4 sm:px-8 md:px-10   rounded-lg">
            <div className="flex justify-center items-center w-full md:w-1/3 mb-6 md:mb-0">
              <img src={Srinu} alt="" className="h-40 w-40 sm:h-52 sm:w-52 md:h-60 md:w-60 lg:h-72 lg:w-72 object-cover rounded-lg shadow-lg" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2">Raghavendra English Medium school, Chirala</h2>
              <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-normal">I completed my schooling at Raghavendra English Medium School, Chirala, where I consistently excelled academically and graduated with a distinguished score of 97%.</h2>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row flex-1 justify-between items-center gap-6 md:gap-8 py-10   rounded-lg">
           
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2">Sri Gowthami Junior College, Chirala</h2>
              <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-normal">I have completed my Higher Secondary Education alias intermediate in Sri Gowthami Junior college chirala, with an excelled score of 95%</h2>
            </div>
            <div className="flex justify-center items-center w-full md:w-1/3 mb-6 md:mb-0">
              <img src={Srinu} alt="" className="h-40 w-40 sm:h-52 sm:w-52 md:h-60 md:w-60 lg:h-72 lg:w-72 object-cover rounded-lg shadow-lg" />
            </div>
          </div>
          {/* Add more education/experience cards below as needed, all responsive */}
          <div className="flex flex-col md:flex-row flex-1 justify-between items-center gap-6 md:gap-8 py-10   rounded-lg">
            <div className="flex justify-center items-center w-full md:w-1/3 mb-6 md:mb-0">
              <img src={Srinu} alt="" className="h-40 w-40 sm:h-52 sm:w-52 md:h-60 md:w-60 lg:h-72 lg:w-72 object-cover rounded-lg shadow-lg" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2">Lakireddy Balireddy College of Engineering</h2>
              <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-normal">At the present time, I persuading my Bachelors Degree BTech in Lakireddy BaliReddy college of Engineering, Mylavaram. Iam a student of AI&ML branch.</h2>
            </div>
          </div>
        </div>
    </div>
  )
}

export default EdBack
