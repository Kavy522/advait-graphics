import React from 'react';
import { motion } from 'framer-motion';

const ProjectItem = ({ project, setSelectedProject }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
      onClick={() => setSelectedProject(project)}
    >
      <div className="relative h-56">
        <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
          <h3 className="text-white text-2xl font-bold">{project.title}</h3>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectItem;