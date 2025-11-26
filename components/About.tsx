import React from 'react';
import { Users, Video, Gift } from 'lucide-react';
import { StatItem } from '../types';

const About: React.FC = () => {
  const stats: StatItem[] = [
    { value: "7.9K+", label: "Suscriptores", icon: Users },
    { value: "33+", label: "Videos Educativos", icon: Video },
    { value: "100%", label: "Contenido Gratuito", icon: Gift },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="lg:w-1/2">
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-purple-50 border border-purple-100">
              <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 uppercase tracking-wider">
                Sobre Nosotros
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Quiénes Somos
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              En MoreMedia creemos que la tecnología debe ser para todos. Creamos contenido para ayudar a tu empresa a comunicar mejor apoyándonos con la Inteligencia Artificial, automatización y herramientas digitales.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
               <div className="p-4 border-l-4 border-pink-500 bg-gray-50 rounded-r-lg">
                  <p className="font-semibold text-gray-800">Misión</p>
                  <p className="text-sm text-gray-600">Democratizar la IA para todos.</p>
               </div>
               <div className="p-4 border-l-4 border-blue-500 bg-gray-50 rounded-r-lg">
                  <p className="font-semibold text-gray-800">Visión</p>
                  <p className="text-sm text-gray-600">Impulsar el crecimiento digital.</p>
               </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="lg:w-1/2 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className={`p-8 rounded-2xl shadow-xl border border-gray-100 bg-white transform hover:-translate-y-2 transition-transform duration-300 ${index === 2 ? 'sm:col-span-2' : ''}`}
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center mb-4 text-white shadow-lg">
                    <stat.icon size={24} />
                  </div>
                  <h3 className="text-4xl font-extrabold text-gray-900 mb-2">{stat.value}</h3>
                  <p className="text-gray-500 font-medium text-lg">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;