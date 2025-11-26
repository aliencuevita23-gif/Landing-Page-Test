import React from 'react';
import { PlayCircle, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-pink-500 via-purple-600 to-blue-500">
      
      {/* Abstract Background Element (Optional visual flair) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white blur-3xl mix-blend-overlay"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-blue-300 blur-3xl mix-blend-overlay"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
          Tu socio estratégico en el<br className="hidden md:block" /> crecimiento de tu empresa
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 font-medium mb-4 max-w-3xl mx-auto">
          Somos el complemento para tu crecimiento exponencial de tu Pyme
        </p>
        
        <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed">
          Hacemos que la IA potencie y agilice tu crecimiento y rentabilidad.
          <br />
          <span className="text-white font-semibold">Tutoriales, consejos y herramientas para principiantes.</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="https://www.youtube.com/@Guille_Kut" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-purple-600 font-bold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <PlayCircle size={24} className="text-pink-500" />
            Ver Canal de YouTube
          </a>
          
          <a 
            href="#services"
            className="w-full sm:w-auto px-8 py-4 rounded-full border-2 border-white/30 text-white font-bold text-lg hover:bg-white/10 hover:border-white transition-all duration-300 flex items-center justify-center gap-2"
          >
            Explorar Servicios
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
      
      {/* Wave divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="relative block w-full h-[60px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;