import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';

export const Blog = () => {
  const posts = [
    {
      title: '5 Consejos para mantener tu jardín en verano',
      excerpt: 'Descubre las mejores prácticas para cuidar tus plantas durante las olas de calor...',
      date: '12 May, 2024',
      author: 'Admin',
      image: 'https://images.unsplash.com/photo-1558905619-1ae7d188094a?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Cómo elegir al electricista adecuado',
      excerpt: 'La seguridad en casa es lo primero. Te enseñamos en qué fijarte antes de contratar...',
      date: '08 May, 2024',
      author: 'Equipo ProServ',
      image: 'https://images.unsplash.com/photo-1621905252507-b354bcadc0e2?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'El futuro del trabajo local y comunitario',
      excerpt: 'Por qué las plataformas de servicios de vecindario están transformando la economía...',
      date: '01 May, 2024',
      author: 'CEO ProServ',
      image: 'https://images.unsplash.com/photo-1522071823991-b1ae5e6a3048?auto=format&fit=crop&q=80&w=600'
    }
  ];

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black text-brand-blue mb-6">Blog & <span className="text-brand-turquoise">Noticias</span></h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          Mantente al día con consejos profesionales, historias de éxito y novedades de nuestra comunidad.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {posts.map((post, idx) => (
          <motion.article 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="relative h-64 rounded-[2.5rem] overflow-hidden mb-6 shadow-xl">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-2xl text-xs font-black text-brand-blue flex items-center gap-2">
                <Calendar size={14} className="text-brand-turquoise" />
                {post.date}
              </div>
            </div>
            
            <div className="px-2">
              <div className="flex items-center gap-2 text-brand-turquoise text-xs font-bold uppercase tracking-widest mb-4">
                <User size={14} />
                Por {post.author}
              </div>
              <h3 className="text-2xl font-black text-brand-blue mb-4 group-hover:text-brand-turquoise transition-colors leading-tight">
                {post.title}
              </h3>
              <p className="text-slate-500 mb-6 leading-relaxed">
                {post.excerpt}
              </p>
              <button className="flex items-center gap-2 text-brand-blue font-black group-hover:gap-4 transition-all">
                Leer más <ArrowRight size={18} className="text-brand-turquoise" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};
