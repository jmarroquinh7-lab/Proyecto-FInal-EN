import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  Star, 
  Clock, 
  CheckCircle, 
  MessageSquare, 
  DollarSign, 
  ArrowUpRight 
} from 'lucide-react';
import { ServiceRequest } from '../types';

interface ProfessionalDashboardProps {
  requests: ServiceRequest[];
  onUpdateStatus: (id: string, status: ServiceRequest['status'], extra?: Partial<ServiceRequest>) => void;
}

export const ProfessionalDashboard = ({ requests, onUpdateStatus }: ProfessionalDashboardProps) => {
  const stats = [
    { label: 'Ingresos Totales', val: '$2,450', icon: DollarSign, trend: '+12%', color: 'text-green-600' },
    { label: 'Clientes Nuevos', val: '24', icon: Users, trend: '+5%', color: 'text-blue-600' },
    { label: 'Valoración Media', val: '4.9', icon: Star, trend: 'Unchanged', color: 'text-yellow-500' },
    { label: 'Proyectos Activos', val: requests.filter(r => r.status === 'Aceptada').length.toString(), icon: TrendingUp, trend: '+2', color: 'text-brand-turquoise' },
  ];

  const handleCotizar = (id: string) => {
    const budget = window.prompt('Ingresa el presupuesto estimado para este servicio:', '50');
    if (budget) {
      onUpdateStatus(id, 'Cotizada', { 
        budget: parseInt(budget), 
        professionalNote: 'Este es un presupuesto estimado basado en tu descripción.' 
      });
    }
  };

  const pendingRequests = requests.filter(r => r.status === 'Pendiente' && r.professionalId !== '');
  const publicRequests = requests.filter(r => r.status === 'Pendiente' && r.professionalId === '');

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-bold text-brand-blue mb-2">Panel de Control</h1>
          <p className="text-slate-600">Bienvenido de nuevo, Pedro. Gestiona tus trabajos y encuentra nuevas oportunidades.</p>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-black text-brand-blue">Pedro Martínez</p>
            <p className="text-xs text-brand-turquoise font-bold">Mecánico Verificado</p>
          </div>
          <img src="https://i.pravatar.cc/150?u=p1" alt="Avatar" className="w-12 h-12 rounded-2xl border-2 border-brand-turquoise" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 glass-card"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl bg-slate-50 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <span className={`text-xs font-bold ${stat.trend.includes('+') ? 'text-green-500' : 'text-slate-400'}`}>
                {stat.trend}
              </span>
            </div>
            <h3 className="text-3xl font-black text-brand-blue mb-1">{stat.val}</h3>
            <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          {/* Direct Incoming Requests */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-brand-blue">Solicitudes Directas</h2>
              <span className="px-3 py-1 bg-brand-blue/5 text-brand-blue rounded-full text-xs font-bold">
                {pendingRequests.length} pendientes
              </span>
            </div>
            
            <div className="space-y-6">
              {pendingRequests.map((req, idx) => (
                <motion.div
                  key={req.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 glass-card flex flex-col md:flex-row gap-6 items-start md:items-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-brand-blue/5 flex items-center justify-center text-brand-blue shrink-0 font-display font-black text-xl">
                    {req.clientName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-brand-blue text-lg">{req.clientName}</h3>
                      <span className="text-xs font-bold text-slate-400">{new Date(req.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm text-slate-500 mb-4 line-clamp-1">{req.description}</p>
                    <div className="flex gap-4">
                      <span className="flex items-center gap-1 text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                        <Clock size={12} /> {req.preferredDate}
                      </span>
                      <span className="flex items-center gap-1 text-xs font-bold text-brand-turquoise bg-cyan-50 px-3 py-1 rounded-full">
                        {req.serviceName}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2 w-full md:w-auto">
                    <button 
                      onClick={() => handleCotizar(req.id)}
                      className="flex-1 md:flex-none px-6 py-2 bg-brand-blue text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-blue/20"
                    >
                      Cotizar
                    </button>
                    <button 
                      onClick={() => onUpdateStatus(req.id, 'Rechazada')}
                      className="flex-1 md:flex-none px-6 py-2 border border-slate-200 text-slate-400 rounded-xl text-sm font-bold hover:bg-slate-50"
                    >
                      Ignorar
                    </button>
                  </div>
                </motion.div>
              ))}

              {pendingRequests.length === 0 && (
                <div className="text-center py-10 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-100">
                   <p className="text-slate-400 font-bold">No tienes solicitudes directas.</p>
                </div>
              )}
            </div>
          </section>

          {/* Public Marketplace */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-brand-blue">Marketplace del Barrio</h2>
              <span className="px-3 py-1 bg-brand-turquoise/5 text-brand-turquoise rounded-full text-xs font-bold">
                {publicRequests.length} oportunidades
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {publicRequests.map((req, idx) => (
                <motion.div
                  key={req.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 bg-cyan-50/20 border border-brand-turquoise/10 rounded-[2rem] hover:bg-cyan-50/40 transition-all group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-brand-turquoise/10 text-brand-turquoise flex items-center justify-center font-bold">
                        {req.clientName[0]}
                      </div>
                      <div>
                        <h4 className="font-bold text-brand-blue text-sm">{req.serviceName}</h4>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{req.preferredDate}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-slate-400 font-black uppercase">Max. Presupuesto</p>
                      <p className="text-brand-turquoise font-black">${req.budget}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-3 mb-6 min-h-[48px] leading-relaxed">
                    {req.description}
                  </p>
                  <button 
                    onClick={() => handleCotizar(req.id)}
                    className="w-full py-3 bg-brand-blue text-white rounded-xl text-xs font-black shadow-lg shadow-brand-blue/20 hover:bg-brand-turquoise transition-all"
                  >
                    Enviar Cotización
                  </button>
                </motion.div>
              ))}

              {publicRequests.length === 0 && (
                <div className="col-span-2 text-center py-10 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-100">
                   <p className="text-slate-400 font-bold">No hay necesidades públicas activas.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar: Activity & Active Projects */}
        <div className="space-y-8">
          <div className="p-8 bg-brand-blue rounded-[3rem] text-white shadow-2xl">
            <h3 className="text-xl font-bold mb-6">Próxima Tarea</h3>
            <div className="bg-white/10 p-4 rounded-2xl mb-6">
              <p className="text-xs font-bold text-brand-turquoise uppercase tracking-widest mb-1">En 2 horas</p>
              <h4 className="font-bold text-lg mb-2">Reparación de Lavadora</h4>
              <p className="text-sm text-white/60">Calle Falsa 123, Juan Pérez</p>
            </div>
            <button className="w-full py-4 bg-brand-turquoise rounded-2xl font-bold text-sm shadow-xl shadow-brand-turquoise/20 flex items-center justify-center gap-2">
              Ver detalles <ArrowUpRight size={18} />
            </button>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-bold text-brand-blue mb-6">Reseñas Recientes</h3>
            <div className="space-y-6">
              {[1, 2].map(i => (
                <div key={i} className="border-b border-slate-100 last:border-0 pb-4 last:pb-0">
                  <div className="flex gap-1 mb-2">
                    {[1,2,3,4,5].map(s => <Star key={s} size={12} fill={s <= 4 ? "#EAB308" : "none"} className={s <= 4 ? "text-yellow-500" : "text-slate-200"} />)}
                  </div>
                  <p className="text-sm text-slate-600 mb-2 italic">"Excelente trabajo, muy profesional y puntual. Recomendado."</p>
                  <p className="text-xs font-bold text-brand-blue">- Cliente Satisfecho</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
