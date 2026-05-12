import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';
import logoImg from '../img/Logo.png';

export const Login = ({ setPage }: { setPage: (p: string) => void }) => {
  const [isProfessional, setIsProfessional] = useState(false);

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center bg-slate-50 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-white flex items-center justify-center rounded-2xl mx-auto mb-6 shadow-xl overflow-hidden p-2 border border-slate-100">
            <img 
              src={logoImg}
              alt="ProServ Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-3xl font-bold text-brand-blue mb-2">Bienvenido a ProServ</h1>
          <p className="text-slate-500">Conecta con los mejores profesionales locales</p>
        </div>

        <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
          <div className="flex p-1 bg-slate-50 rounded-2xl mb-8">
            <button 
              onClick={() => setIsProfessional(false)}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${!isProfessional ? 'bg-white shadow-sm text-brand-blue' : 'text-slate-400'}`}
            >
              Cliente
            </button>
            <button 
              onClick={() => setIsProfessional(true)}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${isProfessional ? 'bg-white shadow-sm text-brand-blue' : 'text-slate-400'}`}
            >
              Profesional
            </button>
          </div>

          <form className="space-y-6" onSubmit={e => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-400 ml-4">Correo Electrónico</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input 
                  type="email" 
                  placeholder="nombre@ejemplo.com"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-turquoise focus:bg-white transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-400 ml-4">Contraseña</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-turquoise focus:bg-white transition-all"
                />
              </div>
            </div>

            <button 
              onClick={() => setPage('dashboard')}
              className="btn-primary w-full py-4 text-lg shadow-lg shadow-brand-blue/10"
            >
              Iniciar Sesión
              <ArrowRight size={20} className="ml-2" />
            </button>
          </form>

          <div className="mt-10">
            <div className="relative flex items-center mb-10">
              <div className="flex-1 border-t border-slate-100"></div>
              <span className="px-4 text-xs font-bold uppercase text-slate-300">O continuar con</span>
              <div className="flex-1 border-t border-slate-100"></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-3 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all text-slate-600 font-semibold text-sm">
                <Chrome size={18} /> Google
              </button>
              <button className="flex items-center justify-center gap-2 py-3 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all text-slate-600 font-semibold text-sm">
                <Github size={18} /> GitHub
              </button>
            </div>
          </div>
        </div>

        <p className="text-center mt-10 text-slate-500 text-sm">
          ¿No tienes una cuenta? <button className="text-brand-turquoise font-bold hover:underline">Regístrate ahora</button>
        </p>
      </motion.div>
    </div>
  );
};
