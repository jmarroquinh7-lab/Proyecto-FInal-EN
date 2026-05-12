import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <h1 className="text-5xl font-bold text-brand-blue mb-6">Ponte en contacto <span className="text-brand-turquoise">con nosotros</span></h1>
          <p className="text-lg text-slate-600 mb-12 leading-relaxed">
            ¿Tienes alguna duda sobre la plataforma o necesitas ayuda técnica? Nuestro equipo está listo para asistirte en todo momento.
          </p>

          <div className="space-y-8">
            {[
              { icon: Mail, title: 'Email', val: 'contacto@proserv.local' },
              { icon: Phone, title: 'Teléfono', val: '+52 (55) 9876 5432' },
              { icon: MapPin, title: 'Ubicación', val: 'Oficina Central, Sector Industrial' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-brand-turquoise">
                  <item.icon size={24} />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-slate-400 tracking-widest mb-1">{item.title}</h4>
                  <p className="text-xl font-bold text-brand-blue">{item.val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100"
        >
          <form className="space-y-6" onSubmit={e => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 ml-4">Nombre Completo</label>
                <input 
                  type="text" 
                  placeholder="Juan Pérez"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 ml-4">Asunto</label>
                <input 
                  type="text" 
                  placeholder="Consulta general"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-400 ml-4">Email</label>
              <input 
                type="email" 
                placeholder="juan@ejemplo.com"
                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-400 ml-4">Mensaje</label>
              <textarea 
                rows={5}
                placeholder="¿En qué podemos ayudarte?"
                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all resize-none"
              ></textarea>
            </div>

            <button className="btn-primary w-full py-4 shadow-xl shadow-brand-blue/20">
              Enviar Mensaje
              <Send size={18} className="ml-2" />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};
