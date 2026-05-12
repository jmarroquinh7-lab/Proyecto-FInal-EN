import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Settings, 
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Plus,
  X,
  CreditCard as DollarIcon
} from 'lucide-react';
import { ServiceRequest } from '../types';

interface ClientRequestsProps {
  requests: ServiceRequest[];
  onChat: (profId: string) => void;
  onUpdateStatus: (id: string, status: ServiceRequest['status']) => void;
  onAddRequest: (request: ServiceRequest) => void;
}

export const ClientRequests = ({ requests, onChat, onUpdateStatus, onAddRequest }: ClientRequestsProps) => {
  const [activeTab, setActiveTab] = useState<'Activas' | 'Finalizadas' | 'Canceladas'>('Activas');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: '',
    date: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRequest: ServiceRequest = {
      id: `pub-${Math.floor(Math.random() * 10000)}`,
      clientId: 'c1',
      clientName: 'Juan Pérez',
      professionalId: '', // Empty means public
      professionalName: 'Público',
      serviceName: formData.title,
      description: formData.description,
      status: 'Pendiente',
      createdAt: new Date().toISOString(),
      preferredDate: formData.date || 'Próximamente',
      budget: parseInt(formData.budget) || 0
    };
    onAddRequest(newRequest);
    setShowModal(false);
    setFormData({ title: '', description: '', budget: '', date: '' });
  };

  const filteredRequests = requests.filter(req => {
    if (activeTab === 'Activas') return ['Pendiente', 'Cotizada', 'Aceptada'].includes(req.status);
    if (activeTab === 'Finalizadas') return req.status === 'Finalizada';
    if (activeTab === 'Canceladas') return req.status === 'Rechazada';
    return true;
  });

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-bold text-brand-blue mb-2">Mis Solicitudes</h1>
          <p className="text-slate-600">Sigue el estado de tus pedidos y presupuestos en tiempo real.</p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-4">
          <button 
            onClick={() => setShowModal(true)}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-brand-turquoise text-white rounded-2xl font-black shadow-lg shadow-brand-turquoise/20 hover:scale-105 transition-all"
          >
            <Plus size={20} /> Publicar Necesidad
          </button>
          <div className="flex bg-slate-100 p-1 rounded-2xl">
            {(['Activas', 'Finalizadas', 'Canceladas'] as const).map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === tab ? 'bg-white text-brand-blue shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {filteredRequests.map((req, idx) => (
          <motion.div
            key={req.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-8 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden"
          >
            {!req.professionalId && (
              <div className="absolute top-0 right-0 bg-brand-turquoise/10 text-brand-turquoise px-4 py-1 text-[10px] font-black uppercase tracking-widest rounded-bl-xl">
                Solicitud Pública
              </div>
            )}
            <div className="w-full md:w-1/4">
              <div className={`px-4 py-1.5 rounded-full text-xs font-black uppercase mb-4 inline-flex items-center gap-2 ${
                req.status === 'Pendiente' ? 'bg-yellow-100 text-yellow-700' :
                req.status === 'Cotizada' ? 'bg-blue-100 text-blue-700' :
                req.status === 'Aceptada' ? 'bg-green-100 text-green-700' :
                req.status === 'Finalizada' ? 'bg-slate-100 text-brand-turquoise' :
                'bg-red-100 text-red-700'
              }`}>
                {req.status === 'Pendiente' || req.status === 'Cotizada' ? <Clock size={14} /> : 
                 req.status === 'Aceptada' || req.status === 'Finalizada' ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
                {req.status}
              </div>
              <h3 className="text-2xl font-black text-brand-blue mb-2">{req.serviceName}</h3>
              <p className="text-sm font-bold text-slate-400">ID: #{req.id.toUpperCase()}</p>
            </div>

            <div className="flex-grow md:border-l md:pl-8 border-slate-100">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Detalles del Servicio</h4>
                  <p className="text-slate-600 mb-6 leading-relaxed">{req.description}</p>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 text-sm font-bold text-brand-blue">
                      <Clock size={16} /> {req.preferredDate}
                    </div>
                    <div className="flex items-center gap-2 text-sm font-bold text-brand-blue">
                       <MapPin size={16} /> Su domicilio
                    </div>
                  </div>
                </div>

                {req.status === 'Cotizada' && (
                  <div className="bg-brand-blue/5 p-6 rounded-[2rem]">
                    <h4 className="text-xs font-black text-brand-blue uppercase tracking-widest mb-4">Presupuesto Recibido</h4>
                    <div className="flex items-end gap-2 mb-4">
                      <span className="text-4xl font-black text-brand-blue">${req.budget}</span>
                      <span className="text-sm font-bold text-slate-400 mb-1">Total estimado</span>
                    </div>
                    <p className="text-sm text-slate-500 mb-6">{req.professionalNote}</p>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => onUpdateStatus(req.id, 'Aceptada')}
                        className="py-3 bg-brand-blue text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-blue/20"
                      >
                        Aceptar
                      </button>
                      <button 
                        onClick={() => onUpdateStatus(req.id, 'Rechazada')}
                        className="py-3 border border-slate-200 text-slate-400 rounded-xl text-sm font-bold hover:bg-slate-50"
                      >
                        Rechazar
                      </button>
                    </div>
                  </div>
                )}

                {req.status === 'Aceptada' && (
                   <div className="bg-green-50 p-6 rounded-[2rem] flex flex-col justify-center items-center text-center">
                      <CheckCircle2 className="text-green-500 mb-4" size={40} />
                      <h4 className="font-bold text-brand-blue mb-1">¡Servicio Aceptado!</h4>
                      <p className="text-xs text-slate-500">El profesional se pondrá en contacto pronto para coordinar.</p>
                      <button 
                        onClick={() => onUpdateStatus(req.id, 'Finalizada')}
                        className="mt-4 text-xs font-bold text-brand-turquoise underline"
                      >
                        Marcar como finalizado
                      </button>
                   </div>
                )}

                {req.status === 'Pendiente' && (
                  <div className="flex flex-col justify-center items-center text-center p-8 border-2 border-dashed border-slate-100 rounded-[2rem]">
                    <div className="animate-pulse mb-4 p-4 rounded-full bg-yellow-50 text-yellow-500">
                      <Clock size={32} />
                    </div>
                    <h4 className="font-bold text-brand-blue mb-1">Esperando respuesta</h4>
                    <p className="text-xs text-slate-400">El profesional revisará tu solicitud pronto.</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex md:flex-col gap-4 w-full md:w-auto">
              <button 
                onClick={() => onChat(req.professionalId)}
                className="flex-1 md:flex-none p-4 rounded-2xl bg-white border border-slate-100 shadow-sm text-brand-blue hover:text-brand-turquoise transition-all"
              >
                <MessageSquare size={24} />
              </button>
              <button 
                onClick={() => alert('Configuración de la solicitud próximamente...')}
                className="flex-1 md:flex-none p-4 rounded-2xl bg-white border border-slate-100 shadow-sm text-brand-blue hover:text-brand-turquoise transition-all"
              >
                <Settings size={24} />
              </button>
            </div>
          </motion.div>
        ))}

        {filteredRequests.length === 0 && (
          <div className="text-center py-24 bg-slate-50 rounded-[3rem] border border-dashed border-slate-200">
             <h3 className="text-2xl font-bold text-brand-blue mb-2">No hay solicitudes en esta sección</h3>
             <p className="text-slate-500">Tus gestiones aparecerán aquí conforme cambien de estado.</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-brand-blue/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[3rem] shadow-2xl p-10 overflow-hidden"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-6 right-6 p-2 text-slate-400 hover:text-brand-blue transition-all"
              >
                <X size={24} />
              </button>
              
              <h2 className="text-3xl font-black text-brand-blue mb-2">Publicar Necesidad</h2>
              <p className="text-slate-500 mb-8 text-sm">Describe lo que necesitas y los profesionales del barrio te enviarán sus cotizaciones.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">¿Qué necesitas?</label>
                  <input 
                    required
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    placeholder="Ej: Pintar sala, Reparar lavadora..."
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all font-medium"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Descripción detallada</label>
                  <textarea 
                    required
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    placeholder="Cuéntanos más detalles para recibir mejores presupuestos..."
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all font-medium min-h-[120px]"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Presupuesto ($)</label>
                    <input 
                      type="number"
                      value={formData.budget}
                      onChange={e => setFormData({...formData, budget: e.target.value})}
                      placeholder="Ej: 500"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Fecha sugerida</label>
                    <input 
                      type="text"
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                      placeholder="Ej: 20 de Mayo"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all font-medium"
                    />
                  </div>
                </div>
                
                <button 
                  type="submit"
                  className="w-full py-5 bg-brand-blue text-white rounded-[2rem] font-black shadow-xl shadow-brand-blue/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Publicar ahora
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
