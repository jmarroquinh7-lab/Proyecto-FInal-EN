import React from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Shield, Star } from 'lucide-react';

export const Pricing = () => {
  const plans = [
    {
      name: 'Básico',
      price: 'Gratis',
      desc: 'Ideal para quienes empiezan a buscar ayuda local.',
      features: ['Búsqueda ilimitada', 'Chat con profesionales', 'Historial de 3 meses', 'Soporte vía email'],
      button: 'Comenzar Gratis',
      popular: false
    },
    {
      name: 'Premium',
      price: '$9.99',
      period: '/mes',
      desc: 'Para usuarios frecuentes que buscan beneficios exclusivos.',
      features: ['Todo lo del Básico', 'Prioridad en solicitudes', 'Descuentos exclusivos', 'Soporte 24/7 dedicado', 'Seguro de protección Plus'],
      button: 'Obtener Premium',
      popular: true
    },
    {
      name: 'Profesional',
      price: '$19.99',
      period: '/mes',
      desc: 'Herramientas avanzadas para profesionales del vecindario.',
      features: ['Perfil Verificado', 'Panel de estadísticas', 'Mayor visibilidad', 'Gestión de cobros', 'Cero comisiones'],
      button: 'Plan Pro',
      popular: false
    }
  ];

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black text-brand-blue mb-6">Planes y <span className="text-brand-turquoise">Tarifas</span></h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          Sin costos ocultos. Elige el plan que mejor se adapte a tus necesidades y comienza a disfrutar de ProServ.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`relative p-10 rounded-[3rem] border transition-all ${
              plan.popular 
              ? 'bg-brand-blue text-white shadow-2xl border-transparent scale-105 z-10' 
              : 'bg-white text-brand-blue border-slate-100 shadow-xl'
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-turquoise text-white px-4 py-1 rounded-full text-xs font-black uppercase">
                Más Popular
              </span>
            )}
            <h3 className="text-2xl font-black mb-2">{plan.name}</h3>
            <div className="flex items-end gap-1 mb-6">
              <span className="text-4xl font-black">{plan.price}</span>
              {plan.period && <span className={plan.popular ? 'text-white/60' : 'text-slate-400'}>{plan.period}</span>}
            </div>
            <p className={`text-sm mb-8 font-medium ${plan.popular ? 'text-white/70' : 'text-slate-500'}`}>
              {plan.desc}
            </p>
            
            <ul className="space-y-4 mb-10">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-semibold">
                  <div className={`p-1 rounded-full ${plan.popular ? 'bg-brand-turquoise' : 'bg-brand-turquoise/10 text-brand-turquoise'}`}>
                    <Check size={14} />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>

            <button className={`w-full py-4 rounded-2xl font-black transition-all ${
              plan.popular 
              ? 'bg-brand-turquoise text-white shadow-xl shadow-brand-turquoise/20 hover:scale-[1.02]' 
              : 'bg-slate-50 text-brand-blue border border-slate-100 hover:bg-slate-100'
            }`}>
              {plan.button}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
