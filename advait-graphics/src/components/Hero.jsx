import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="home" className="h-screen flex flex-col items-center justify-center bg-red-800 text-white relative overflow-hidden">
      <div className="text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex items-center justify-center mb-4"
        >
          <img
            src="https://i.ibb.co/fYcHG8MP/logo.jpg"
            alt="Advait Graphics Logo"
            className="w-24 h-24 md:w-32 md:h-32 rounded-full mr-4"
          />
          <h1
            className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-yellow-400 to-amber-500 text-transparent bg-clip-text"
          >
            Advait Graphics
          </h1>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xl md:text-2xl mb-8 text-yellow-400"
        >
          Crafting Visual Excellence
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <Link
            to="works"
            smooth={true}
            duration={500}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-8 rounded-full text-lg cursor-pointer transition duration-300 ease-in-out transform hover:scale-105 hover:-translate-y-1"
          >
            View My Work
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;