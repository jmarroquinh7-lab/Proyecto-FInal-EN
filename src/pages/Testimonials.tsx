import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export const Testimonials = () => {
  const testimonials = [
    {
      name: 'Laura Méndez',
      role: 'Vecina de Polanco',
      content: 'ProServ me salvó un domingo a media noche cuando se rompió una tubería. Julian llegó en 20 minutos y lo solucionó todo. ¡Increíble!',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?u=t1'
    },
    {
      name: 'Carlos Estévez',
      role: 'Pequeño Empresario',
      content: 'He contratado a varios electricistas y mecánicos por aquí para mi negocio. La calidad es constante y los precios son muy justos.',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?u=t2'
    },
    {
      name: 'Sofía Valderrama',
      role: 'Estudiante',
      content: 'Me encanta que puedo ver las reseñas de mis vecinos antes de contratar. Me da mucha seguridad saber que son profesionales de confianza.',
      rating: 4,
      avatar: 'https://i.pravatar.cc/150?u=t3'
    },
    {
      name: 'Miguel Ángel',
      role: 'Residente Sector Norte',
      content: 'La mejor plataforma para encontrar gente que realmente sabe lo que hace. El sistema de chat es súper rápido.',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?u=t4'
    }
  ];

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black text-brand-blue mb-6">Lo que dicen <span className="text-brand-turquoise">nuestros usuarios</span></h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          Miles de vecinos ya confían en ProServ para solucionar sus problemas cotidianos.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {testimonials.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="p-10 bg-white border border-slate-100 rounded-[3rem] shadow-xl relative"
          >
            <Quote className="absolute top-8 right-8 text-slate-50 opacity-20" size={120} />
            <div className="flex gap-1 mb-6">
              {[1, 2, 3, 4, 5].map(s => (
                <Star key={s} size={20} fill={s <= item.rating ? "#00B4D8" : "none"} className={s <= item.rating ? "text-brand-turquoise" : "text-slate-200"} />
              ))}
            </div>
            <p className="text-xl text-brand-blue font-medium mb-10 leading-relaxed italic relative z-10">
              "{item.content}"
            </p>
            <div className="flex items-center gap-4">
              <img src={item.avatar} alt={item.name} className="w-14 h-14 rounded-2xl shadow-sm" />
              <div>
                <h4 className="font-black text-brand-blue">{item.name}</h4>
                <p className="text-sm text-brand-turquoise font-bold">{item.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
