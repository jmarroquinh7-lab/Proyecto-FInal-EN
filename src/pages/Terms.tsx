import React from 'react';

export const Terms = () => {
  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-5xl font-black text-brand-blue mb-10">Términos y <span className="text-brand-turquoise">Condiciones</span></h1>
      
      <div className="prose prose-slate max-w-none space-y-8 text-slate-600">
        <section>
          <h2 className="text-2xl font-bold text-brand-blue mb-4">1. Aceptación de los Términos</h2>
          <p>Al acceder y utilizar ProServ, usted acepta estar sujeto a estos Términos y Condiciones. Si no está de acuerdo con alguna parte de estos términos, no podrá utilizar nuestros servicios.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-brand-blue mb-4">2. Uso del Servicio</h2>
          <p>Usted es responsable de mantener la confidencialidad de su cuenta y contraseña. ProServ se reserva el derecho de rechazar servicios o cancelar cuentas a su entera discreción.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-brand-blue mb-4">3. Conducta del Usuario</h2>
          <p>Los usuarios deben interactuar de manera respetuosa y honesta. Cualquier intento de fraude, acoso o uso indebido de la plataforma resultará en la expulsión inmediata.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-brand-blue mb-4">4. Pagos y Transacciones</h2>
          <p>Los precios de los servicios son establecidos por los profesionales. ProServ actúa como intermediario. Las cancelaciones están sujetas a las políticas específicas de cada profesional o plan contratado.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-brand-blue mb-4">5. Limitación de Responsabilidad</h2>
          <p>ProServ no se hace responsable de la calidad del trabajo físico realizado por los profesionales, aunque fomentamos un sistema de reseñas estricto para garantizar la excelencia.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-brand-blue mb-4">6. Modificaciones</h2>
          <p>Nos reservamos el derecho de modificar estos términos en cualquier momento. El uso continuado de la plataforma implica la aceptación de los nuevos términos.</p>
        </section>
      </div>
    </div>
  );
};
