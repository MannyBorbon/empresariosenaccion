import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const offerings = [
  {
    title: 'Reuniones Semanales',
    description: 'Encuentros estructurados para intercambiar oportunidades.',
  },
  {
    title: 'Red de Referidos',
    description: 'Sistema exclusivo de recomendaciones entre miembros.',
  },
  {
    title: 'Eventos Privados',
    description: 'Conferencias y cenas reservadas para la comunidad.',
  },
  {
    title: 'Directorio Exclusivo',
    description: 'Acceso directo a todos los miembros verificados.',
  },
];

export default function MembershipRefined() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="membresia"
      ref={ref}
      className="py-32 md:py-40"
      style={{ background: '#f8f7f4' }}
    >
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Label */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1 }}
            className="text-xs tracking-[0.3em] text-stone-400 uppercase mb-16 text-center"
          >
            La Membresía
          </motion.p>

          {/* Intro */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-2xl md:text-3xl font-serif font-light text-stone-700 leading-relaxed text-center mb-20"
          >
            Una experiencia diseñada para empresarios 
            que valoran la calidad sobre la cantidad.
          </motion.p>

          {/* Offerings grid */}
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
            {offerings.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                className="text-center md:text-left"
              >
                <h3 className="text-lg font-serif text-stone-800 mb-3">
                  {item.title}
                </h3>
                <p className="text-stone-500 font-light">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Testimonial */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-24 pt-16 border-t border-stone-200 text-center"
          >
            <p className="text-lg font-serif italic text-stone-600 mb-6 max-w-xl mx-auto">
              "En mi primer año, generé más de $200,000 en nuevos contratos 
              a través de referidos de la comunidad."
            </p>
            <p className="text-sm text-stone-400">
              María García · García Marketing
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
