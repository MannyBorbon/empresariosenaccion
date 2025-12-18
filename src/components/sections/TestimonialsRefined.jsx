import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "En mi primer año como miembro, cerré más de $200,000 en nuevos contratos a través de referidos de la comunidad. La inversión se pagó sola en el primer mes.",
    author: "María García",
    title: "CEO, García Marketing Solutions",
    result: "$200K+ en contratos",
  },
  {
    quote: "Las conexiones que he formado aquí no son solo de negocios. Son amistades genuinas con personas que comparten mis valores y mi visión de hacer negocios con integridad.",
    author: "Carlos Rodríguez",
    title: "Fundador, Rodríguez Construction",
    result: "3 alianzas estratégicas",
  },
  {
    quote: "Lo que diferencia a esta comunidad es la calidad de los miembros. Aquí no hay vendedores agresivos, hay empresarios serios que entienden el valor de las relaciones a largo plazo.",
    author: "Ana Martínez",
    title: "Directora, Bella Vida Wellness",
    result: "45 referidos en un año",
  },
  {
    quote: "Después de 10 años como miembro, puedo decir que esta comunidad ha sido fundamental para el crecimiento de mi empresa. El ROI es incalculable.",
    author: "Roberto Sánchez",
    title: "Presidente, Sánchez Legal Group",
    result: "10 años de membresía",
  },
];

export default function TestimonialsRefined() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonios" ref={ref} className="py-24 lg:py-32 bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-sm text-[#d4af37] uppercase tracking-wider mb-4 block"
          >
            Testimonios
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#1e3a5f] leading-[1.2]"
          >
            Lo que dicen nuestros miembros
          </motion.h2>
        </div>

        {/* Main testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-gray-50 rounded-2xl p-10 md:p-16 relative">
            <Quote size={48} className="text-[#d4af37]/20 absolute top-8 left-8" />
            
            <div className="relative">
              <p className="text-xl md:text-2xl text-[#1e3a5f]/80 leading-relaxed mb-8 font-serif italic">
                "{testimonials[current].quote}"
              </p>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#1e3a5f]">{testimonials[current].author}</p>
                  <p className="text-sm text-[#1e3a5f]/50">{testimonials[current].title}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-[#d4af37] font-semibold">{testimonials[current].result}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-10 pt-8 border-t border-[#1e3a5f]/10">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-lg border border-[#1e3a5f]/20 flex items-center justify-center hover:border-[#1e3a5f] transition-colors"
              >
                <ChevronLeft size={20} className="text-[#1e3a5f]" />
              </button>
              <span className="text-sm text-[#1e3a5f]/50">
                {current + 1} / {testimonials.length}
              </span>
              <button
                onClick={next}
                className="w-10 h-10 rounded-lg border border-[#1e3a5f]/20 flex items-center justify-center hover:border-[#1e3a5f] transition-colors"
              >
                <ChevronRight size={20} className="text-[#1e3a5f]" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: '98%', label: 'Tasa de renovación anual' },
            { value: '3.5x', label: 'ROI promedio reportado' },
            { value: '45+', label: 'Referidos mensuales promedio' },
            { value: '4.9/5', label: 'Calificación de satisfacción' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-serif font-bold text-[#1e3a5f] mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-[#1e3a5f]/50">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
