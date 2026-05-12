import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Users, UserCheck, LogIn, Mail, Home, LayoutDashboard, ClipboardList, MessageSquare } from 'lucide-react';
import logoImg from '../img/Logo.png';

interface NavbarProps {
  currentPage: string;
  setPage: (page: string) => void;
}

export const Navbar = ({ currentPage, setPage }: NavbarProps) => {
  const navItems = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'services', label: 'Servicios', icon: Briefcase },
    { id: 'professionals', label: 'Profesionales', icon: UserCheck },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'requests', label: 'Solicitudes', icon: ClipboardList },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setPage('home')}
          >
            <div className="w-12 h-12 bg-white flex items-center justify-center rounded-xl overflow-hidden shadow-sm group-hover:scale-105 transition-transform">
              <img 
                src={logoImg}
                alt="ProServ Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-xl font-display font-extrabold text-brand-blue tracking-tight">
              Pro<span className="text-brand-turquoise">Serv</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className={`nav-link flex items-center gap-2 ${
                  currentPage === item.id ? 'nav-link-active' : ''
                }`}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setPage('login')}
              className="px-4 py-2 text-sm font-bold text-brand-blue hover:text-brand-turquoise transition-colors"
            >
              Log In
            </button>
            <button 
              onClick={() => setPage('login')}
              className="btn-secondary"
            >
              Registrarse
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
