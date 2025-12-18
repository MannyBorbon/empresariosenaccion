import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const testimonials = [
  {
    quote: "Las conexiones que he formado aquí no son solo de negocios. Son amistades genuinas con personas que comparten mis valores.",
    author: "María García",
    title: "García Marketing Solutions",
  },
  {
    quote: "En diez años de carrera, ninguna inversión ha tenido mejor retorno que mi membresía en esta comunidad.",
    author: "Carlos Rodríguez",
    title: "Rodríguez Construction",
  },
  {
    quote: "Lo que diferencia a este grupo es la calidad de las personas. Aquí no hay vendedores, hay empresarios serios.",
    author: "Ana Martínez",
    title: "Bella Vida Wellness",
  },
];

export default function TestimonialsElegant() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="comunidad"
      ref={ref}
      className="py-28 md:py-36"
      style={{ background: '#ffffff' }}
    >
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-12"
          >
            <div className="w-12 h-px bg-amber-700/40" />
            <span className="text-xs tracking-[0.3em] text-stone-500 uppercase">
              Voces de la Comunidad
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif text-stone-900 leading-[1.3]"
          >
            Lo que nuestros miembros dicen
          </motion.h2>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            >
              <blockquote className="mb-8">
                <p className="text-lg text-stone-700 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </blockquote>
              <div>
                <p className="font-medium text-stone-900">{testimonial.author}</p>
                <p className="text-sm text-stone-500">{testimonial.title}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-24 pt-16 border-t border-stone-200 max-w-4xl mx-auto"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { value: '98%', label: 'Tasa de renovación' },
              { value: '3.5x', label: 'ROI promedio' },
              { value: '45+', label: 'Referidos mensuales' },
              { value: '4.9', label: 'Satisfacción' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-serif text-stone-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-xs text-stone-500 tracking-wide uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
