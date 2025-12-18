import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "En mi primer año como miembro, cerré más de $200,000 en nuevos contratos directamente a través de referidos de la comunidad. La inversión en la membresía se pagó en el primer mes.",
    author: "María García",
    role: "CEO, García Marketing Solutions",
    metric: "+$200K en contratos",
  },
  {
    quote: "Lo que diferencia a Empresarios en Acción es la calidad de los miembros. Son empresarios serios, comprometidos y siempre dispuestos a ayudar. He formado alianzas que han transformado mi negocio.",
    author: "Carlos Rodríguez",
    role: "Presidente, Rodríguez Construction",
    metric: "3 alianzas estratégicas",
  },
  {
    quote: "Llegué a Phoenix sin conocer a nadie en el mundo empresarial. Hoy tengo una red de más de 50 contactos de confianza que me refieren clientes constantemente.",
    author: "Ana Martínez",
    role: "Fundadora, Bella Vida Spa",
    metric: "+150% crecimiento anual",
  },
];

export default function TestimonialsProfessional() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section
      ref={ref}
      className="py-24 md:py-32"
      style={{ background: '#0a0a0a' }}
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="text-amber-500 text-sm font-medium tracking-wide mb-4">
              Testimonios
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-light text-white leading-tight mb-6">
              Lo que dicen nuestros miembros
            </h2>
            <p className="text-lg text-white/50 font-light mb-8">
              Resultados reales de empresarios que han transformado sus negocios 
              a través de nuestra comunidad.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
              <div>
                <div className="text-2xl font-display font-light text-white mb-1">98%</div>
                <div className="text-sm text-white/40">Renovación</div>
              </div>
              <div>
                <div className="text-2xl font-display font-light text-white mb-1">4.9/5</div>
                <div className="text-sm text-white/40">Satisfacción</div>
              </div>
              <div>
                <div className="text-2xl font-display font-light text-white mb-1">3.5x</div>
                <div className="text-sm text-white/40">ROI promedio</div>
              </div>
            </div>
          </motion.div>

          {/* Right - Testimonial card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white/[0.02] border border-white/5 rounded-lg p-8 md:p-10">
              <Quote size={32} className="text-amber-500/30 mb-6" />
              
              <blockquote className="text-xl text-white/80 font-light leading-relaxed mb-8">
                "{testimonials[current].quote}"
              </blockquote>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">{testimonials[current].author}</p>
                  <p className="text-white/40 text-sm">{testimonials[current].role}</p>
                </div>
                <div className="px-4 py-2 bg-green-500/10 rounded">
                  <span className="text-green-400 text-sm font-medium">
                    {testimonials[current].metric}
                  </span>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === current ? 'bg-amber-500' : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded border border-white/10 flex items-center justify-center hover:border-white/20 transition-colors"
                >
                  <ChevronLeft size={18} className="text-white/60" />
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 rounded border border-white/10 flex items-center justify-center hover:border-white/20 transition-colors"
                >
                  <ChevronRight size={18} className="text-white/60" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
