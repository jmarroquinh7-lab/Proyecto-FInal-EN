import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Shield, Zap, Globe } from 'lucide-react';

export const Home = ({ setPage }: { setPage: (p: string) => void }) => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-4 rounded-full bg-cyan-100 text-brand-turquoise text-[10px] font-black uppercase tracking-widest mb-6">
                Servicios Locales de Confianza
              </span>
              <h1 className="text-6xl lg:text-8xl font-black text-brand-blue leading-[0.9] mb-8">
                Expertos de confianza <br/>
                <span className="text-brand-turquoise">en tu vecindario</span>
              </h1>
              <p className="text-lg text-slate-500 mb-10 max-w-lg leading-relaxed">
                Conectamos a vecinos con los mejores mecánicos, electricistas, fontaneros y más. Encuentra servicios verificados cerca de ti de forma rápida y segura.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <button 
                  onClick={() => setPage('services')}
                  className="btn-primary group"
                >
                  Explorar Servicios
                  <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
                </button>
                <button 
                  onClick={() => setPage('professionals')}
                  className="px-8 py-4 bg-white border border-slate-200 text-brand-blue font-bold rounded-2xl shadow-sm hover:bg-slate-50 transition-colors"
                >
                  ¿Eres Profesional?
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-[3rem] bg-brand-blue/5 overflow-hidden relative border border-slate-100 p-8 flex items-center justify-center">
                <div className="w-full h-full rounded-[2rem] bg-white shadow-2xl flex flex-col p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-full bg-brand-turquoise/20 flex items-center justify-center text-brand-turquoise">
                      <Star fill="currentColor" />
                    </div>
                    <div>
                      <div className="h-4 w-32 bg-slate-100 rounded-full mb-2"></div>
                      <div className="h-3 w-48 bg-slate-50 rounded-full"></div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-10 w-full bg-slate-50 rounded-2xl"></div>
                    <div className="h-10 w-full bg-slate-50 rounded-2xl"></div>
                    <div className="h-10 w-3/4 bg-slate-50 rounded-2xl"></div>
                  </div>
                  <div className="mt-auto flex justify-between items-center">
                    <div className="flex -space-x-4">
                      {[1,2,3,4].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                           <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" />
                        </div>
                      ))}
                    </div>
                    <div className="text-sm font-semibold text-brand-blue">+2,500 Clientes</div>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-brand-turquoise/20 blur-3xl rounded-full"></div>
                <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-brand-blue/10 blur-3xl rounded-full"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-brand-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { val: '1.2k+', label: 'Profesionales' },
              { val: '4.9/5', label: 'Satisfacción' },
              { val: '24h', label: 'Respuesta Media' },
              { val: '100%', label: 'Seguros' },
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-black text-white mb-2">{stat.val}</div>
                <div className="text-[11px] text-brand-turquoise/80 font-bold uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-brand-blue mb-6">¿Qué necesitas hoy?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Encuentra profesionales calificados para resolver cualquier problema en tu hogar o negocio.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Confianza', desc: 'Perfiles verificados y reseñas reales de tus propios vecinos.' },
              { icon: Zap, title: 'Inmediatez', desc: 'Encuentra ayuda en minutos para emergencias 24/7.' },
              { icon: Globe, title: 'Cercanía', desc: 'Apoya a los trabajadores de tu comunidad local.' },
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 bg-white rounded-[2.5rem] shadow-sm border border-slate-100"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-turquoise/10 flex items-center justify-center text-brand-turquoise mb-6">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-brand-blue mb-3">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}

            <motion.div 
              whileHover={{ scale: 1.02 }}
              onClick={() => setPage('requests')}
              className="p-8 bg-brand-turquoise rounded-[2.5rem] shadow-xl shadow-brand-turquoise/20 text-white cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="text-xl font-black mb-3">Publicar Necesidad</h3>
              <p className="text-sm text-white/80 leading-relaxed mb-6">¿No encuentras lo que buscas? Publica tu necesidad y recibe ofertas.</p>
              <span className="text-xs font-black uppercase tracking-widest border-b-2 border-white/40 group-hover:border-white transition-colors">Empezar ahora</span>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
