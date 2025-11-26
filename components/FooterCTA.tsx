import React from 'react';

const FooterCTA: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-gradient-to-br from-pink-500 via-purple-600 to-blue-500">
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
          ¿Listo para Dominar la IA?
        </h2>
        <p className="text-xl text-blue-100 mb-10 font-medium">
          Únete a miles que ya están emprendiendo con nosotros
        </p>
        
        <a 
          href="https://www.youtube.com/@Guille_Kut" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block px-10 py-5 bg-white rounded-full text-purple-600 font-bold text-xl shadow-2xl hover:scale-105 hover:shadow-white/20 transition-all duration-300"
        >
          Suscribirse al Canal
        </a>
      </div>
      
      {/* Decorative Circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 opacity-20 blur-3xl rounded-full translate-x-1/3 translate-y-1/3"></div>
    </section>
  );
};

export default FooterCTA;