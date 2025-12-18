import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function AboutElegant() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="nosotros"
      ref={ref}
      className="py-28 md:py-36"
      style={{ background: '#ffffff' }}
    >
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-12"
          >
            <div className="w-12 h-px bg-amber-700/40" />
            <span className="text-xs tracking-[0.3em] text-stone-500 uppercase">
              Nuestra Historia
            </span>
          </motion.div>

          {/* Main text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-stone-900 leading-[1.3] mb-10">
              Desde 2014, hemos cultivado un espacio donde los empresarios 
              más destacados de Arizona construyen relaciones que perduran.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid md:grid-cols-2 gap-12 text-stone-600 leading-relaxed"
          >
            <p>
              Empresarios en Acción nació de una convicción simple: los negocios 
              más exitosos se construyen sobre relaciones genuinas. No buscamos 
              cantidad, sino calidad. Cada miembro es cuidadosamente seleccionado 
              por su integridad, trayectoria y compromiso con la excelencia.
            </p>
            <p>
              Hoy, nuestra comunidad reúne a más de 500 líderes empresariales 
              que han generado colectivamente más de $15 millones en oportunidades 
              de negocio. Pero más allá de los números, lo que nos define son las 
              amistades y alianzas que trascienden lo transaccional.
            </p>
          </motion.div>

          {/* Quote */}
          <motion.blockquote
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-20 pt-12 border-t border-stone-200"
          >
            <p className="text-2xl md:text-3xl font-serif text-stone-900 italic leading-relaxed mb-6">
              "Tu red es tu patrimonio más valioso. Cuídala como cuidas tu negocio."
            </p>
            <cite className="text-sm text-stone-500 not-italic tracking-wide">
              — Filosofía fundacional
            </cite>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
