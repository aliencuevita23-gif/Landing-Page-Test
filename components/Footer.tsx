import React from 'react';
import { Youtube, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <span className="text-2xl font-bold text-white tracking-tighter">Rodri3D</span>
          <p className="text-sm mt-2">© {new Date().getFullYear()} Todos los derechos reservados.</p>
        </div>

        <div className="flex space-x-6">
          <a href="#" className="hover:text-pink-500 transition-colors"><Youtube size={24} /></a>
          <a href="#" className="hover:text-pink-500 transition-colors"><Instagram size={24} /></a>
          <a href="#" className="hover:text-pink-500 transition-colors"><Twitter size={24} /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;