import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const skills = [
  { name: 'Photoshop', level: 95 },
  { name: 'Illustrator', level: 90 },
  { name: 'Figma', level: 85 },
  { name: 'Adobe XD', level: 80 },
  { name: 'After Effects', level: 75 },
  { name: 'Premiere Pro', level: 70 },
];

const About = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="py-20 bg-gray-50 text-gray-900" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <motion.div
            variants={itemVariants}
            whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-1.5 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
            <img
              className="relative rounded-lg shadow-lg w-full h-auto"
              src="https://via.placeholder.com/500"
              alt="Advait Graphics"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <h2 className="text-4xl font-bold mb-4">About Me</h2>
            <p className="text-lg mb-6">
              I am a passionate graphic designer with a keen eye for detail and a love for creating beautiful and functional designs. With over 5 years of experience, I have helped businesses of all sizes to build their brand identity and create stunning visual experiences.
            </p>
            <h3 className="text-2xl font-bold mb-4">My Skills</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {skills.map((skill) => (
                <div key={skill.name} className="bg-white p-4 rounded-lg shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold">{skill.name}</span>
                    <span className="text-sm">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <motion.div
                      className="bg-yellow-400 h-2.5 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: inView ? `${skill.level}%` : 0 }}
                      transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;