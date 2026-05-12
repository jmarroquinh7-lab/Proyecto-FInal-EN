import React from 'react';

export const Privacy = () => {
  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-5xl font-black text-brand-blue mb-10">Política de <span className="text-brand-turquoise">Privacidad</span></h1>
      
      <div className="prose prose-slate max-w-none space-y-8 text-slate-600">
        <section>
          <h2 className="text-2xl font-bold text-brand-blue mb-4">1. Introducción</h2>
          <p>En ProServ, valoramos su privacidad. Esta Política de Privacidad describe cómo recopilamos, usamos y compartimos su información personal cuando utiliza nuestro sitio web y servicios.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-brand-blue mb-4">2. Información que recopilamos</h2>
          <p>Recopilamos información que usted nos proporciona directamente, como cuando crea una cuenta, solicita un servicio o se comunica con nuestro soporte técnico.</p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>Nombre y datos de contacto.</li>
            <li>Información de geolocalización para conectar servicios cercanos.</li>
            <li>Historial de transacciones y valoraciones.</li>
            <li>Comunicaciones realizadas a través de nuestro chat.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-brand-blue mb-4">3. Uso de la información</h2>
          <p>Utilizamos la información recopilada para:</p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>Proporcionar, mantener y mejorar nuestros servicios.</li>
            <li>Procesar transacciones y enviar notificaciones relacionadas.</li>
            <li>Facilitar la comunicación entre clientes y profesionales.</li>
            <li>Detectar y prevenir fraudes o actividades ilegales.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-brand-blue mb-4">4. Compartir información</h2>
          <p>No vendemos su información personal. Solo compartimos datos con profesionales o clientes según sea necesario para completar un servicio o cuando la ley lo requiera.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-brand-blue mb-4">5. Seguridad</h2>
          <p>Implementamos medidas de seguridad técnicas y organizativas para proteger sus datos personales contra el acceso no autorizado o la pérdida.</p>
        </section>
      </div>
    </div>
  );
};
