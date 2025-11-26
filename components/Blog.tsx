import React from 'react';
import { BlogPost } from '../types';
import { Calendar, Clock } from 'lucide-react';

const Blog: React.FC = () => {
  const posts: BlogPost[] = [
    {
      title: "Crea tu Primer Agente de IA en 27 Minutos",
      excerpt: "Tutorial completo para construir un agente que organice tus finanzas automáticamente.",
      date: "Hace 6 días",
      tag: "Tutorial",
      imageUrl: "https://picsum.photos/800/600?random=1"
    },
    {
      title: "ChatGPT vs Gemini: ¿Cuál Elegir en 2025?",
      excerpt: "Comparativa completa de las dos IAs más populares y cuál se adapta mejor a ti.",
      date: "Hace 2 semanas",
      tag: "Comparativa",
      imageUrl: "https://picsum.photos/800/600?random=2"
    },
    {
      title: "Make.com: Automatiza Sin Código",
      excerpt: "Crea automatizaciones profesionales sin escribir una línea de código.",
      date: "Hace 3 semanas",
      tag: "Herramientas",
      imageUrl: "https://picsum.photos/800/600?random=3"
    }
  ];

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    Últimas Novedades
                </h2>
                <p className="text-gray-600">Aprende con nuestros artículos y tutoriales más recientes.</p>
            </div>
            <a href="#" className="hidden md:block text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                Ver todo el blog →
            </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <article 
              key={index} 
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow duration-300 flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur text-xs font-bold uppercase tracking-wide text-green-500 rounded-full shadow-sm">
                    {post.tag}
                  </span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-xs text-gray-500 mb-4 space-x-4">
                    <span className="flex items-center"><Calendar size={14} className="mr-1"/> {post.date}</span>
                    <span className="flex items-center"><Clock size={14} className="mr-1"/> 5 min lectura</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-purple-600 transition-colors cursor-pointer">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-6 flex-grow">
                  {post.excerpt}
                </p>
                
                <button className="text-left text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-80 transition-opacity">
                  Leer artículo completo
                </button>
              </div>
            </article>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
            <a href="#" className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                Ver todo el blog →
            </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;