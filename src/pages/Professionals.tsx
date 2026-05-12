import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Award, Star, Search, Map as MapIcon, X, ArrowRight } from 'lucide-react';
import { professionals } from '../data';
import { Professional, ServiceRequest } from '../types';

interface ProfessionalsProps {
  onHire: (request: ServiceRequest) => void;
}

export const Professionals = ({ onHire }: ProfessionalsProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortByDistance, setSortByDistance] = useState(false);
  const [selectedProf, setSelectedProf] = useState<Professional | null>(null);

  const filteredProfs = professionals
    .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => sortByDistance ? a.distance - b.distance : 0);

  const handleHire = (prof: Professional) => {
    const description = window.prompt(`Describe brevemente lo que necesitas de ${prof.name}:`, `Mantenimiento preventivo`);
    if (description) {
      const newRequest: ServiceRequest = {
        id: `sr${Math.floor(Math.random() * 10000)}`,
        clientId: 'c1', // Mock current user
        clientName: 'Juan Pérez',
        professionalId: prof.id,
        professionalName: prof.name,
        serviceName: prof.title,
        status: 'Pendiente',
        description: description,
        createdAt: new Date().toISOString(),
        preferredDate: 'Mañana, 10:00 AM',
      };
      onHire(newRequest);
      setSelectedProf(null);
    }
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <h1 className="text-4xl font-bold text-brand-blue mb-2">Nuestros Profesionales</h1>
          <p className="text-slate-600">Expertos calificados listos para ayudarte en tu próximo desafío.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por nombre o título..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all"
            />
          </div>
          <button 
            onClick={() => setSortByDistance(!sortByDistance)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold transition-all border ${
              sortByDistance 
              ? 'bg-brand-turquoise text-white border-transparent' 
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <MapIcon size={18} />
            {sortByDistance ? 'Ordenado por cercanía' : 'Ordenar por cercanía'}
          </button>
        </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProfs.map((prof, idx) => (
          <motion.div
            key={prof.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-5 rounded-[2rem] border border-slate-100 bg-slate-50/30 hover:border-brand-turquoise/30 transition-all flex items-center group cursor-pointer"
            onClick={() => setSelectedProf(prof)}
          >
            <div className="w-16 h-16 rounded-2xl border-2 border-white overflow-hidden shadow-sm shrink-0 transition-transform group-hover:rotate-3">
              <img src={prof.avatar} alt={prof.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="ml-4 flex-grow text-left">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-brand-blue">{prof.name}</h3>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[9px] font-black text-brand-turquoise bg-cyan-50 px-2 py-0.5 rounded-full uppercase">
                    A {prof.distance}KM
                  </span>
                  <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full uppercase ${
                    prof.status === 'Disponible' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {prof.status}
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-500 line-clamp-1">{prof.title}</p>
              
              <div className="flex items-center mt-1 text-[11px] text-yellow-500 font-bold">
                <Star fill="currentColor" size={12} className="mr-1" />
                {prof.rating}
                <span className="text-slate-400 font-normal ml-2">(120 reseñas)</span>
              </div>
            </div>

            <div className="ml-2 p-2 bg-white rounded-xl shadow-sm text-brand-blue opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowRight size={16} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Professional Detail Modal */}
      <AnimatePresence>
        {selectedProf && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProf(null)}
              className="absolute inset-0 bg-brand-blue/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: 50 }}
              className="relative w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl p-10 overflow-hidden"
            >
              <button 
                onClick={() => setSelectedProf(null)}
                className="absolute top-8 right-8 p-3 hover:bg-slate-50 rounded-full transition-colors text-slate-400"
              >
                <X size={24} />
              </button>

              <div className="flex flex-col md:flex-row gap-10">
                <div className="md:w-1/3">
                  <img 
                    src={selectedProf.avatar} 
                    alt={selectedProf.name} 
                    className="w-full aspect-[4/5] object-cover rounded-[3rem] shadow-xl"
                  />
                </div>
                <div className="md:w-2/3">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-brand-turquoise/10 text-brand-turquoise text-xs font-bold uppercase tracking-widest mb-4">
                    {selectedProf.title}
                  </span >
                  <h3 className="text-4xl font-bold text-brand-blue mb-2">{selectedProf.name}</h3>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-slate-50 p-4 rounded-3xl">
                      <p className="text-xs text-slate-400 font-bold uppercase mb-1">Experiencia</p>
                      <p className="font-bold text-brand-blue">{selectedProf.experience}</p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-3xl">
                      <p className="text-xs text-slate-400 font-bold uppercase mb-1">Ubicación</p>
                      <p className="font-bold text-brand-blue">{selectedProf.location}</p>
                    </div>
                  </div>

                  <div className="bg-brand-blue/5 p-4 rounded-3xl mb-8 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400 font-bold uppercase mb-1">Teléfono de contacto</p>
                      <p className="text-xl font-bold text-brand-blue">{selectedProf.phone}</p>
                    </div>
                    <div className={`px-4 py-1.5 rounded-full text-xs font-black uppercase ${
                      selectedProf.status === 'Disponible' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {selectedProf.status}
                    </div>
                  </div>

                  <p className="text-slate-600 leading-relaxed mb-8">
                    {selectedProf.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-10">
                    {selectedProf.skills.map(skill => (
                      <span key={skill} className="px-4 py-2 bg-slate-100 rounded-full text-sm font-medium text-slate-600">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <button 
                    onClick={() => handleHire(selectedProf)}
                    className="btn-primary w-full shadow-lg shadow-brand-blue/20"
                  >
                    Contratar Profesional
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
