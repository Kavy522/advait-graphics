import React from 'react';

const socialLinks = [
  { name: 'Twitter', icon: 'T', url: '#' },
  { name: 'Instagram', icon: 'I', url: '#' },
  { name: 'LinkedIn', icon: 'L', url: '#' },
];

const Footer = () => {
  return (
    <footer className="bg-gray-50 text-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p>&copy; {new Date().getFullYear()} Advait Graphics. All rights reserved.</p>
          </div>
          <div className="flex space-x-4">
            {socialLinks.map(link => (
              <a key={link.name} href={link.url} className="text-gray-500 hover:text-yellow-400 transition-colors duration-300">
                <span className="sr-only">{link.name}</span>
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-xl font-bold">{link.icon}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;