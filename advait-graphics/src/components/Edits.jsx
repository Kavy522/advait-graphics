import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';

const Edits = () => {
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
    <section id="edits" className="py-20 bg-gray-50 text-gray-900" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.h2 variants={itemVariants} className="text-4xl font-bold text-center mb-12">Photo Edits</motion.h2>
          <motion.div variants={itemVariants} className="max-w-4xl mx-auto mb-16">
            <ReactCompareSlider
              itemOne={<ReactCompareSliderImage src="https://via.placeholder.com/800x500/0000FF/FFFFFF?text=Before" alt="Before image" />}
              itemTwo={<ReactCompareSliderImage src="https://via.placeholder.com/800x500/FF0000/FFFFFF?text=After" alt="After image" />}
              className="rounded-lg overflow-hidden shadow-lg"
            />
          </motion.div>

          <motion.h2 variants={itemVariants} className="text-4xl font-bold text-center mb-12">Video Edits</motion.h2>
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
            <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Edits;