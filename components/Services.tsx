import React from 'react';
import { Film, Bot, Code, Palette, Zap } from 'lucide-react';
import { ServiceItem } from '../types';

const Services: React.FC = () => {
  const services: ServiceItem[] = [
    {
      title: "Tutoriales de Animación 2D Y 3D con IA",
      description: "Aprende a usar ChatGPT, Claude, Midjourney y más herramientas de IA con tutoriales paso a paso para principiantes.",
      icon: Film
    },
    {
      title: "Automatización con IA",
      description: "Descubre cómo automatizar tareas repetitivas usando agentes de IA, desde organizar finanzas hasta crear contenido.",
      icon: Bot
    },
    {
      title: "Programación para Todos",
      description: "Crea tus primeras aplicaciones web sin ser programador. De la idea al deploy en producción.",
      icon: Code
    },
    {
      title: "Diseño con IA",
      description: "Aprende a crear imágenes, logos y contenido visual profesional usando herramientas de IA generativa.",
      icon: Palette
    },
    {
      title: "Productividad Digital",
      description: "Optimiza tu trabajo con herramientas de IA para gestión de proyectos, notas inteligentes y organización.",
      icon: Zap
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Potencia tus habilidades y tu negocio con nuestras soluciones educativas y estratégicas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
            >
              <div className="w-14 h-14 rounded-xl bg-purple-50 text-purple-600 group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-purple-600 group-hover:text-white transition-all duration-300 flex items-center justify-center mb-6">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
              
              <div className="mt-auto pt-6">
                <a href="#contact" className="inline-flex items-center text-green-500 font-semibold text-sm hover:text-green-600 transition-colors">
                  Saber más <span className="ml-1 text-xs">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;