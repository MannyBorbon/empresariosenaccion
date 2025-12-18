import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const testimonials = [
  {
    quote: "En mi primer año como miembro, cerré más de $200,000 en nuevos contratos a través de referidos de la comunidad.",
    author: "María García",
    company: "García Marketing Solutions",
  },
  {
    quote: "Las conexiones que he formado aquí son invaluables. He establecido tres alianzas estratégicas que duplicaron mi capacidad.",
    author: "Carlos Rodríguez",
    company: "Rodríguez Construction",
  },
  {
    quote: "Lo que diferencia a esta comunidad es la calidad de los miembros. Son empresarios serios y comprometidos.",
    author: "Ana Martínez",
    company: "Bella Vida Spa",
  },
];

export default function ResultsCorporate() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="resultados"
      ref={ref}
      className="py-20 md:py-28 border-t border-neutral-200"
      style={{ background: '#fafafa' }}
    >
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-sm text-neutral-500 font-medium mb-4">
            Resultados
          </p>
          <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 leading-tight">
            Lo que dicen nuestros miembros
          </h2>
        </motion.div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-neutral-200 p-8"
            >
              <p className="text-neutral-700 leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="font-medium text-neutral-900">{testimonial.author}</p>
                <p className="text-sm text-neutral-500">{testimonial.company}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Metrics */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 pt-12 border-t border-neutral-200"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '98%', label: 'Tasa de renovación anual' },
              { value: '3.5x', label: 'ROI promedio reportado' },
              { value: '45+', label: 'Referidos mensuales promedio' },
              { value: '4.9/5', label: 'Calificación de satisfacción' },
            ].map((metric) => (
              <div key={metric.label} className="text-center">
                <div className="text-2xl md:text-3xl font-serif text-neutral-900 mb-1">
                  {metric.value}
                </div>
                <div className="text-sm text-neutral-500">{metric.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
