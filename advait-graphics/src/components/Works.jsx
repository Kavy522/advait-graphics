import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectItem from './ProjectItem';
import Modal from './Modal';

const projects = [
  { id: 1, title: 'Logo Design', category: 'logos', imageUrl: 'https://via.placeholder.com/500x400?text=Logo+1', description: 'A modern logo for a tech startup.' },
  { id: 2, title: 'Branding Identity', category: 'branding', imageUrl: 'https://via.placeholder.com/500x400?text=Branding+1', description: 'A complete branding package for a fashion brand.' },
  { id: 3, title: 'Web Design', category: 'web', imageUrl: 'https://via.placeholder.com/500x400?text=Web+1', description: 'A responsive website design for a creative agency.' },
  { id: 4, title: 'Logo Redesign', category: 'logos', imageUrl: 'https://via.placeholder.com/500x400?text=Logo+2', description: 'A refreshed logo for an established company.' },
  { id: 5, title: 'Social Media Campaign', category: 'branding', imageUrl: 'https://via.placeholder.com/500x400?text=Branding+2', description: 'Engaging social media graphics for a new product launch.' },
  { id: 6, title: 'E-commerce Website', category: 'web', imageUrl: 'https://via.placeholder.com/500x400?text=Web+2', description: 'A user-friendly e-commerce platform for a retail business.' },
];

const categories = ['all', 'logos', 'branding', 'web'];

const Works = () => {
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (activeFilter === 'all') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(p => p.category === activeFilter));
    }
  }, [activeFilter]);

  return (
    <section id="works" className="py-20 bg-white text-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">My Works</h2>
        <div className="flex justify-center space-x-4 mb-8">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`capitalize px-4 py-2 rounded-md text-lg font-medium transition-colors duration-300 ${
                activeFilter === category
                  ? 'bg-red-800 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}>
              {category}
            </button>
          ))}
        </div>
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map(project => (
              <ProjectItem key={project.id} project={project} setSelectedProject={setSelectedProject} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <Modal project={selectedProject} setSelectedProject={setSelectedProject} />
    </section>
  );
};

export default Works;