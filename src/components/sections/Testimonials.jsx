import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight, Play } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'María García',
    title: 'CEO',
    company: 'García Marketing Solutions',
    image: null,
    initials: 'MG',
    quote: 'En mi primer año como miembro, conseguí más de $200,000 en nuevos contratos solo a través de referidos de otros miembros. Esta comunidad cambió mi negocio por completo.',
    result: '+$200K en contratos',
    rating: 5,
    industry: 'Marketing Digital',
  },
  {
    id: 2,
    name: 'Carlos Rodríguez',
    title: 'Presidente',
    company: 'Rodríguez Construction',
    image: null,
    initials: 'CR',
    quote: 'Las conexiones que he hecho aquí son invaluables. He formado 3 partnerships estratégicos que han duplicado mi capacidad de proyectos. El ROI es increíble.',
    result: '3 partnerships estratégicos',
    rating: 5,
    industry: 'Construcción',
  },
  {
    id: 3,
    name: 'Ana Martínez',
    title: 'Fundadora',
    company: 'Bella Vida Spa',
    image: null,
    initials: 'AM',
    quote: 'Llegué sin conocer a nadie en Phoenix. Hoy tengo una red de más de 50 empresarios que me refieren clientes constantemente. Mi negocio creció 150% en 2 años.',
    result: '+150% crecimiento',
    rating: 5,
    industry: 'Salud y Belleza',
  },
  {
    id: 4,
    name: 'Roberto Sánchez',
    title: 'Director General',
    company: 'Sánchez Auto Group',
    image: null,
    initials: 'RS',
    quote: 'Lo que más valoro es la calidad de los miembros. Son empresarios serios, comprometidos y siempre dispuestos a ayudar. Es como tener un board de asesores.',
    result: 'Red de confianza',
    rating: 5,
    industry: 'Automotriz',
  },
  {
    id: 5,
    name: 'Laura Hernández',
    title: 'CEO',
    company: 'Tech Solutions AZ',
    image: null,
    initials: 'LH',
    quote: 'Cada evento es una oportunidad. En una sola reunión cerré un contrato de $50,000 con otro miembro. El networking aquí es diferente, es efectivo.',
    result: '$50K en un evento',
    rating: 5,
    industry: 'Tecnología',
  },
];

const successMetrics = [
  { value: '98%', label: 'Satisfacción' },
  { value: '85%', label: 'Renuevan membresía' },
  { value: '3.5x', label: 'ROI promedio' },
  { value: '45', label: 'Referidos/mes promedio' },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
    }),
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => {
      if (newDirection === 1) {
        return prev === testimonials.length - 1 ? 0 : prev + 1;
      }
      return prev === 0 ? testimonials.length - 1 : prev - 1;
    });
  };

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-primary-950/30 to-dark-950" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
            <Star size={16} className="text-gold-500 fill-gold-500" />
            <span className="text-sm font-medium text-gold-500">Historias de Éxito</span>
          </span>
          <h2 className="heading-lg mb-6">
            <span className="text-white">Lo Que Dicen </span>
            <span className="gradient-text">Nuestros Miembros</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Resultados reales de empresarios que han transformado sus negocios a través del networking
          </p>
        </motion.div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center z-10">
              <Quote size={24} className="text-dark-950" />
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="glass-card p-8 md:p-12"
              >
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  {/* Avatar & Info */}
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center mb-4">
                      <span className="font-display font-bold text-2xl text-dark-950">
                        {currentTestimonial.initials}
                      </span>
                    </div>
                    <div className="text-center md:text-left">
                      <h4 className="font-heading font-bold text-white">{currentTestimonial.name}</h4>
                      <p className="text-gold-500 text-sm">{currentTestimonial.title}</p>
                      <p className="text-gray-500 text-sm">{currentTestimonial.company}</p>
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="flex-1">
                    <div className="flex gap-1 mb-4">
                      {[...Array(currentTestimonial.rating)].map((_, i) => (
                        <Star key={i} size={18} className="text-gold-500 fill-gold-500" />
                      ))}
                    </div>
                    <blockquote className="text-xl md:text-2xl text-white leading-relaxed mb-6">
                      "{currentTestimonial.quote}"
                    </blockquote>
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="px-4 py-2 rounded-full bg-green-500/20 text-green-400 font-semibold">
                        {currentTestimonial.result}
                      </div>
                      <span className="text-gray-500">{currentTestimonial.industry}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setDirection(index > currentIndex ? 1 : -1);
                      setCurrentIndex(index);
                    }}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex ? 'w-8 bg-gold-500' : 'bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => paginate(-1)}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <ChevronLeft size={20} className="text-white" />
                </button>
                <button
                  onClick={() => paginate(1)}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <ChevronRight size={20} className="text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Success Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {successMetrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 text-center group hover:bg-white/10 transition-all"
            >
              <p className="font-heading font-bold text-3xl md:text-4xl text-gold-500 mb-2">
                {metric.value}
              </p>
              <p className="text-gray-400 text-sm">{metric.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 mb-4">¿Listo para escribir tu historia de éxito?</p>
          <motion.a
            href="#contacto"
            className="btn-primary inline-flex"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Únete a la Comunidad
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
