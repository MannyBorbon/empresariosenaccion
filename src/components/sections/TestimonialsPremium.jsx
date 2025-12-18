import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "En mi primer año como miembro, cerré más de $200,000 en nuevos contratos únicamente a través de referidos. Esta comunidad transformó mi negocio.",
    author: "María García",
    role: "CEO, García Marketing Solutions",
    result: "+$200K en contratos",
  },
  {
    id: 2,
    quote: "Las conexiones que he formado aquí son invaluables. He establecido tres partnerships estratégicos que duplicaron mi capacidad de proyectos.",
    author: "Carlos Rodríguez",
    role: "Presidente, Rodríguez Construction",
    result: "3 partnerships estratégicos",
  },
  {
    id: 3,
    quote: "Llegué sin conocer a nadie en Phoenix. Hoy tengo una red de más de 50 empresarios que me refieren clientes constantemente.",
    author: "Ana Martínez",
    role: "Fundadora, Bella Vida Spa",
    result: "+150% crecimiento",
  },
  {
    id: 4,
    quote: "Lo que más valoro es la calidad de los miembros. Son empresarios serios, comprometidos y siempre dispuestos a ayudar.",
    author: "Roberto Sánchez",
    role: "Director General, Sánchez Auto Group",
    result: "Red de confianza",
  },
];

export default function TestimonialsPremium() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const navigate = (dir) => {
    setDirection(dir);
    setCurrent((prev) => {
      if (dir === 1) return (prev + 1) % testimonials.length;
      return prev === 0 ? testimonials.length - 1 : prev - 1;
    });
  };

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 100 : -100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -100 : 100, opacity: 0 }),
  };

  return (
    <section
      id="testimonios"
      ref={ref}
      className="relative py-32 md:py-40 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a1020 0%, #0d1428 100%)' }}
    >
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-500/[0.02] blur-[100px]" />

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-500/50" />
            <span className="text-amber-400/70 text-xs font-medium tracking-[0.3em] uppercase">
              Testimonios
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-500/50" />
          </div>

          <h2 className="text-4xl md:text-5xl font-display font-extralight text-white leading-tight">
            Historias de
            <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent ml-3">
              Éxito
            </span>
          </h2>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative min-h-[300px]">
            {/* Quote icon */}
            <div className="absolute -top-4 left-0 md:left-8">
              <Quote size={48} className="text-amber-500/10" />
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="text-center px-4 md:px-16"
              >
                <blockquote className="text-2xl md:text-3xl font-display font-extralight text-white/80 leading-relaxed mb-10">
                  "{testimonials[current].quote}"
                </blockquote>

                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mb-4">
                    <span className="text-xl font-display font-medium text-[#0a0f1c]">
                      {testimonials[current].author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <p className="text-white font-medium">{testimonials[current].author}</p>
                  <p className="text-white/40 text-sm">{testimonials[current].role}</p>
                  <div className="mt-4 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20">
                    <span className="text-green-400 text-sm font-medium">
                      {testimonials[current].result}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-8 mt-12">
            <button
              onClick={() => navigate(-1)}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-amber-500/30 hover:bg-amber-500/5 transition-all"
            >
              <ChevronLeft size={20} className="text-white/50" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > current ? 1 : -1);
                    setCurrent(index);
                  }}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === current 
                      ? 'w-8 bg-amber-500' 
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => navigate(1)}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-amber-500/30 hover:bg-amber-500/5 transition-all"
            >
              <ChevronRight size={20} className="text-white/50" />
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-24 pt-16 border-t border-white/[0.04]"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '98%', label: 'Tasa de renovación' },
              { value: '3.5x', label: 'ROI promedio' },
              { value: '45+', label: 'Referidos mensuales' },
              { value: '4.9/5', label: 'Calificación' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl md:text-3xl font-display font-extralight text-amber-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-xs text-white/30 tracking-wider uppercase">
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
