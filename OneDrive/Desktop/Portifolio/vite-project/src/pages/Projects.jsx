import React, { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';

function Projects() {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true, // Animates only once
        });
        AOS.refresh(); // In case new elements are added later
    }, []);

    const projects = [
        {
            id: 1,
            title: "Tic Tac Toe with Q-Learning AI",
            description: "This project implements a classic Tic Tac Toe game with an AI opponent trained using the Q-learning reinforcement learning algorithm. The game features a web interface built with Flask, allowing users to play against the AI in their browser.",
            image: "/images/project1.png",
            link: "https://github.com/jakirvk18/TicTacToe.git",
        },
        {
            id: 2,
            title: "Movie Recommendation System",
            description: "This project implements a movie recommendation system using collaborative filtering and content-based filtering techniques. The system analyzes user preferences and movie attributes to suggest relevant films.",
            image: "/images/project2.png",
            link: "https://github.com/jakirvk18/Movie_Recommendation_System.git",
        },
        {
            id: 3,
            title: "Multi-Disease Prediction System with AI Insights",
            description: "This project implements a multi-disease prediction system using machine learning algorithms. It analyzes patient data and provides insights into potential health risks, enabling early intervention and personalized treatment plans.",
            image: "/images/project3.png",
            link: "https://github.com/jakirvk18/Multiple-Disease-Prediction-Model.git",
        },
        {
            id: 4,
            title: "Neural Network from Scratch",
            description: "This project implements a neural network from scratch using Python and NumPy. It covers the fundamentals of neural networks, including forward propagation, backpropagation, and training techniques.",
            image: "/images/project4.png",
            link: "https://github.com/jakirvk18/neuralNetworkFromScratchDigitPrediction.git",
        },
    ];

    return (
        <div
            id="main-div"
            className="bg-black text-white min-h-screen px-4 py-8 sm:px-6 sm:py-10 md:px-8 lg:px-12 xl:px-16 flex flex-col items-center justify-around transition-opacity duration-1000 ease-in-out"
        >
            <h1
                className="font-bitcount text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-center mb-6 sm:mb-8 md:mb-10"
                data-aos="fade-down"
            >
                Projects
            </h1>

            {/* Projects Grid */}
            <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 max-w-[1200px] w-full px-2"
                data-aos="fade-up"
            >
                {projects.map((proj, idx) => (
                    <div
                        key={proj.id}
                        className="group relative w-full h-64 sm:h-72 md:h-80 lg:h-96 xl:h-[400px] rounded-2xl overflow-hidden bg-[#1e1e1e] shadow-lg flex flex-col justify-center hover:shadow-[0_0_20px_rgb(0,217,199),0_0_20px_#1500ff,0_0_20px_rgb(0,217,199),0_0_20px_rgb(25,0,255)] hover:-translate-y-2 transition-all duration-500 ease-in-out"
                        data-aos="zoom-in"
                        data-aos-delay={idx * 100}
                    >
                        <div
                            className="absolute z-20 top-0 left-0 w-full h-full bg-cover bg-center opacity-80 transition-transform duration-300 ease-in-out group-hover:scale-110 group-hover:opacity-30"
                            style={{ backgroundImage: `url(${proj.image})` }}
                        ></div>
                        <div className="relative z-10 p-4 sm:p-5 hidden group-hover:block text-xs sm:text-sm md:text-base leading-[1.6]">
                            <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-2">{proj.title}</h2>
                            <p className="mb-4">{proj.description}</p>
                            <a href={proj.link} target="_blank" rel="noopener noreferrer">
                                <button className="px-4 py-2 rounded-md bg-white text-black font-semibold hover:scale-110 transition-transform duration-300 text-xs sm:text-sm">
                                    See Details
                                </button>
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            {/* More Projects Card */}
            <div
                className="relative z-20 h-64 sm:h-72 md:h-80 lg:h-96 xl:h-[400px] mt-8 sm:mt-10 md:mt-12 md:w-1/2 sm:w-full lg:mt-16 mx-auto rounded-2xl overflow-hidden bg-[#1e1e1e] shadow-lg flex flex-col justify-center hover:shadow-[0_0_20px_rgb(0,217,199),0_0_20px_#1500ff,0_0_20px_rgb(0,217,199),0_0_20px_rgb(25,0,255)] hover:-translate-y-2 transition-all duration-300 ease-in-out"
                data-aos="fade-up"
                data-aos-delay="300"
            >
                <div
                    className="absolute z-20 top-0 left-0 w-full h-full bg-cover bg-center opacity-80 transition-transform duration-300 ease-in-out hover:scale-110 hover:opacity-30"
                    style={{ backgroundImage: "url('/images/project5.png')" }}
                ></div>
                <div className="relative p-4 sm:p-5 text-xs sm:text-sm md:text-base leading-[1.6]">
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-2">For More Projects</h2>
                    <p className="mb-4">
                        Visit my GitHub profile to explore more projects and contributions in the field of machine learning, AI, and web development.
                    </p>
                    <a href="https://github.com/jakirvk18" target="_blank" rel="noopener noreferrer">
                        <button className="px-4 py-2 rounded-md bg-white text-black font-semibold hover:scale-110 transition-transform duration-300 text-xs sm:text-sm">
                            Visit
                        </button>
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Projects;
