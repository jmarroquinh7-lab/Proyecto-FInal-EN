import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { History, X, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { clients } from '../data';
import { Client } from '../types';

export const Clients = () => {
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-brand-blue mb-2">Panel de Clientes</h1>
        <p className="text-slate-600">Gestión de usuarios y seguimiento de servicios contratados.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {clients.map((client, idx) => (
          <motion.div
            key={client.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 glass-card flex flex-col items-center text-center"
          >
            <div className="w-24 h-24 rounded-full border-4 border-slate-50 overflow-hidden mb-6 shadow-sm">
              <img src={client.avatar} alt={client.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="text-2xl font-bold text-brand-blue mb-1">{client.name}</h3>
            <p className="text-slate-500 mb-8 font-medium">{client.email}</p>
            
            <button 
              onClick={() => setSelectedClient(client)}
              className="flex items-center gap-2 text-brand-turquoise font-semibold hover:gap-3 transition-all"
            >
              Ver Historial <History size={18} />
            </button>
          </motion.div>
        ))}
      </div>

      {/* History Modal */}
      <AnimatePresence>
        {selectedClient && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedClient(null)}
              className="absolute inset-0 bg-brand-blue/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[3rem] shadow-2xl p-8 overflow-hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold text-brand-blue">Historial de {selectedClient.name}</h3>
                <button 
                  onClick={() => setSelectedClient(null)}
                  className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                {selectedClient.history.map((item) => (
                  <div key={item.id} className="p-5 bg-slate-50 rounded-2xl flex items-center justify-between border border-slate-100">
                    <div>
                      <h4 className="font-bold text-brand-blue text-lg">{item.serviceName}</h4>
                      <p className="text-sm text-slate-500 flex items-center gap-1">
                        <Clock size={14} /> {item.date}
                      </p>
                    </div>
                    <div className={`px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 ${
                      item.status === 'Completado' ? 'bg-green-100 text-green-700' :
                      item.status === 'En Proceso' ? 'bg-blue-100 text-blue-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {item.status === 'Completado' ? <CheckCircle2 size={14} /> : 
                       item.status === 'En Proceso' ? <Clock size={14} /> : <AlertCircle size={14} />}
                      {item.status}
                    </div>
                  </div>
                ))}
                {selectedClient.history.length === 0 && (
                  <div className="text-center py-12 text-slate-400">
                    No hay servicios registrados todavía.
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
