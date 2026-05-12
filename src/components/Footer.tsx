import React from 'react';
import { Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';
import logoImg from '../img/Logo.png';

interface FooterProps {
  setPage: (page: string) => void;
}

export const Footer = ({ setPage }: FooterProps) => {
  return (
    <footer className="bg-slate-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div 
              className="flex items-center gap-2 mb-8 cursor-pointer group"
              onClick={() => setPage('home')}
            >
              <div className="w-12 h-12 bg-white flex items-center justify-center rounded-xl overflow-hidden p-1 shadow-sm group-hover:scale-105 transition-transform">
                <img 
                  src={logoImg}
                  alt="ProServ Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-2xl font-display font-bold text-white tracking-tight">Pro<span className="text-brand-turquoise">Serv</span></span>
            </div>
            <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
              La plataforma líder en servicios profesionales de confianza. Conectamos vecinos con expertos locales en un entorno seguro y eficiente.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin, Facebook].map((Icon, idx) => (
                <button key={idx} className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-brand-turquoise hover:text-white transition-all">
                  <Icon size={20} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8">Plataforma</h4>
            <ul className="space-y-4">
              <li><button onClick={() => setPage('services')} className="text-slate-400 hover:text-brand-turquoise transition-all">Servicios</button></li>
              <li><button onClick={() => setPage('professionals')} className="text-slate-400 hover:text-brand-turquoise transition-all">Profesionales</button></li>
              <li><button onClick={() => setPage('pricing')} className="text-slate-400 hover:text-brand-turquoise transition-all">Tarifas</button></li>
              <li><button onClick={() => setPage('testimonials')} className="text-slate-400 hover:text-brand-turquoise transition-all">Testimonios</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8">Compañía</h4>
            <ul className="space-y-4">
              <li><button onClick={() => setPage('about')} className="text-slate-400 hover:text-brand-turquoise transition-all">Sobre Nosotros</button></li>
              <li><button onClick={() => setPage('privacy')} className="text-slate-400 hover:text-brand-turquoise transition-all">Privacidad</button></li>
              <li><button onClick={() => setPage('terms')} className="text-slate-400 hover:text-brand-turquoise transition-all">Términos</button></li>
              <li><button onClick={() => setPage('blog')} className="text-slate-400 hover:text-brand-turquoise transition-all">Blog</button></li>
            </ul>
          </div>
        </div>

      <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center space-x-6">
          <p className="text-slate-500 text-[11px]">© 2024 ProServ University Platform</p>
          <span className="flex items-center text-slate-500 text-[11px]">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span> 
            Sistema Online
          </span>
        </div>
        <div className="flex gap-8">
          <button onClick={() => setPage('privacy')} className="text-slate-500 text-[11px] hover:text-white transition-all">Privacidad</button>
          <button onClick={() => setPage('terms')} className="text-slate-500 text-[11px] hover:text-white transition-all">Términos</button>
          <button onClick={() => setPage('contact')} className="text-brand-turquoise text-[11px] hover:text-white transition-all font-bold">Soporte 24/7</button>
        </div>
      </div>
      </div>
    </footer>
  );
};
