import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Modal = ({ project, setSelectedProject }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
        onClick={() => setSelectedProject(null)}
      >
        <motion.div
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.5 }}
          className="bg-white rounded-lg overflow-hidden max-w-3xl w-full mx-4 text-gray-900"
          onClick={(e) => e.stopPropagation()}
        >
          <img src={project.imageUrl} alt={project.title} className="w-full h-auto" />
          <div className="p-6">
            <h2 className="text-3xl font-bold mb-2">{project.title}</h2>
            <p className="text-lg">{project.description}</p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Modal;