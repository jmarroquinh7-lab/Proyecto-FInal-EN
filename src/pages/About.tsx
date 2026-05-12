import React from 'react';
import { motion } from 'motion/react';
import { Target, Users, Heart, Zap } from 'lucide-react';

export const About = () => {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-6xl font-black text-brand-blue mb-8 leading-tight">
              Nuestra misión es <span className="text-brand-turquoise">conectar comunidades</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              ProServ nació con la idea de que la tecnología debería servir para fortalecer los vínculos locales. En un mundo cada vez más digital, creemos que la confianza vecinal es el recurso más valioso.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="p-6 bg-slate-50 rounded-3xl">
                <h3 className="text-4xl font-black text-brand-blue mb-2">2020</h3>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Año de Fundación</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-3xl">
                <h3 className="text-4xl font-black text-brand-blue mb-2">50k+</h3>
                <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Servicios Realizados</p>
              </div>
            </div>
          </motion.div>
          <div className="relative">
             <div className="aspect-video bg-brand-blue rounded-[3rem] shadow-2xl relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1522071823991-b1ae5e6a3048?auto=format&fit=crop&q=80&w=800" 
                  alt="Team" 
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-brand-blue/20 flex items-center justify-center">
                   <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-brand-blue shadow-2xl">
                      <Zap fill="currentColor" size={32} />
                   </div>
                </div>
             </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-32">
          {[
            { icon: Target, title: 'Nuestra Visión', desc: 'Ser la plataforma número uno del mundo para la contratación de servicios locales, transformando la economía de barrio.' },
            { icon: Users, title: 'Nuestro Equipo', desc: 'Un grupo diverso de ingenieros, diseñadores y expertos que trabajan con un solo objetivo: tu satisfacción.' },
            { icon: Heart, title: 'Nuestros Valores', desc: 'Transparencia, seguridad y honestidad en cada interacción. No somos solo una app, somos parte de tu comunidad.' }
          ].map((v, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-10 bg-white border border-slate-100 shadow-xl rounded-[3rem] text-center"
            >
              <div className="w-16 h-16 bg-brand-turquoise/10 rounded-2xl flex items-center justify-center text-brand-turquoise mx-auto mb-8">
                <v.icon size={32} />
              </div>
              <h3 className="text-2xl font-black text-brand-blue mb-4">{v.title}</h3>
              <p className="text-slate-600 leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
