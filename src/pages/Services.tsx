import React from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingCart, Filter, Search } from 'lucide-react';
import { services } from '../data';

interface ServicesProps {
  onHire: () => void;
}

export const Services = ({ onHire }: ServicesProps) => {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-bold text-brand-blue mb-2">Servicios Disponibles</h1>
          <p className="text-slate-600">Explora la variedad de soluciones profesionales que nuestra comunidad ofrece.</p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar servicio..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-turquoise focus:border-transparent transition-all"
            />
          </div>
          <button className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-600 hover:bg-slate-100 transition-all">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, idx) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group glass-card overflow-hidden"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={service.image} 
                alt={service.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-brand-blue flex items-center gap-1">
                <Star size={12} className="text-yellow-500 fill-yellow-500" />
                {service.rating}
              </div>
              <div className="absolute top-4 left-4 bg-brand-turquoise text-white px-3 py-1 rounded-full text-xs font-bold">
                {service.category}
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold text-brand-blue mb-1 line-clamp-1">{service.name}</h3>
              <p className="text-sm text-slate-500 mb-4">Por {service.professionalName}</p>
              
              <div className="flex items-center justify-between mt-auto">
                <div>
                  <span className="text-xs text-slate-400 block font-medium">Desde</span>
                  <span className="text-2xl font-bold text-brand-blue">${service.price}</span>
                </div>
                <button 
                  onClick={onHire}
                  className="bg-brand-blue text-white p-3 rounded-2xl hover:bg-brand-turquoise transition-all flex items-center justify-center group-hover:scale-110"
                >
                  <ShoppingCart size={20} />
                </button>
              </div>
              
              <button 
                onClick={onHire}
                className="w-full mt-6 py-3 border border-slate-200 text-brand-blue rounded-2xl font-semibold hover:bg-brand-blue hover:text-white hover:border-transparent transition-all"
              >
                Contratar
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
