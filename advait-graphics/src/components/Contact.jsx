import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const socialLinks = [
  { name: 'Twitter', icon: 'T', url: '#' },
  { name: 'Instagram', icon: 'I', url: '#' },
  { name: 'LinkedIn', icon: 'L', url: '#' },
];

const Contact = () => {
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
    <section id="contact" className="py-20 bg-white text-gray-900" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.h2 variants={itemVariants} className="text-4xl font-bold text-center mb-12">Contact Me</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div variants={itemVariants}>
              <form action="#" method="POST" className="space-y-6">
                <div>
                  <label htmlFor="name" className="sr-only">Name</label>
                  <motion.input
                    type="text" name="name" id="name" required
                    className="block w-full px-4 py-2 rounded border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Your Name"
                    whileFocus={{ scale: 1.02, borderColor: '#3B82F6' }}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">Email</label>
                  <motion.input
                    type="email" name="email" id="email" required
                    className="block w-full px-4 py-2 rounded border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Your Email"
                    whileFocus={{ scale: 1.02, borderColor: '#3B82F6' }}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="sr-only">Message</label>
                  <motion.textarea
                    name="message" id="message" rows="4" required
                    className="block w-full px-4 py-2 rounded border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Your Message"
                    whileFocus={{ scale: 1.02, borderColor: '#3B82F6' }}
                  ></motion.textarea>
                </div>
                <div>
                  <button type="submit" className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-6 rounded-md transition duration-300 ease-in-out transform hover:scale-105">Send Message</button>
                </div>
              </form>
            </motion.div>
            <motion.div variants={itemVariants}>
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Get in Touch</h3>
                  <p className="text-lg">I'm currently available for freelance work. If you have a project in mind, or just want to say hello, feel free to send me a message.</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Location</h3>
                  <p className="text-lg">New York, NY</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Follow Me</h3>
                  <div className="flex space-x-4">
                    {socialLinks.map(link => (
                      <motion.a
                        key={link.name} href={link.url}
                        className="text-gray-500 hover:text-yellow-400 transition-colors duration-300"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <span className="sr-only">{link.name}</span>
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-xl font-bold">{link.icon}</div>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;