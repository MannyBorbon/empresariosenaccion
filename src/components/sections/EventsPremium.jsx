import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Calendar, MapPin, Clock, Users, ArrowRight, Sparkles } from 'lucide-react';

const events = [
  {
    id: 1,
    type: 'Destacado',
    title: 'Gala Anual de Networking',
    date: '15 de Diciembre, 2024',
    time: '7:00 PM',
    location: 'The Phoenician Resort',
    attendees: 150,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    featured: true,
  },
  {
    id: 2,
    type: 'Semanal',
    title: 'Desayuno de Networking',
    date: 'Cada Martes',
    time: '7:30 AM',
    location: 'The Capital Grille',
    attendees: 35,
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80',
  },
  {
    id: 3,
    type: 'Mensual',
    title: 'Masterclass: Ventas B2B',
    date: '20 de Diciembre, 2024',
    time: '6:00 PM',
    location: 'Virtual + Presencial',
    attendees: 80,
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80',
  },
  {
    id: 4,
    type: 'Exclusivo',
    title: 'Retiro Ejecutivo 2025',
    date: '15-17 de Enero, 2025',
    time: 'Todo el día',
    location: 'Sedona, Arizona',
    attendees: 25,
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80',
  },
];

export default function EventsPremium() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="eventos"
      ref={ref}
      className="relative py-32 md:py-40 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0d1428 0%, #080c15 100%)' }}
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-amber-500/[0.02] blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-500/[0.02] blur-[100px]" />

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16"
        >
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-amber-500 to-transparent" />
              <span className="text-amber-400/70 text-xs font-medium tracking-[0.3em] uppercase">
                Eventos
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extralight text-white leading-tight">
              Experiencias que
              <br />
              <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
                Conectan
              </span>
            </h2>
          </div>

          <motion.a
            href="#"
            className="inline-flex items-center gap-3 px-6 py-3 border border-white/10 rounded-full text-white/60 hover:text-white hover:border-amber-500/30 transition-all group"
            whileHover={{ x: 5 }}
          >
            Ver calendario completo
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>

        {/* Featured Event */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <div className="relative rounded-3xl overflow-hidden group">
            {/* Background image */}
            <div className="absolute inset-0">
              <img
                src={events[0].image}
                alt={events[0].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#080c15] via-[#080c15]/80 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080c15] via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="relative p-8 md:p-12 lg:p-16 min-h-[400px] flex flex-col justify-end">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 mb-6">
                  <Sparkles size={14} className="text-amber-400" />
                  <span className="text-amber-400 text-xs font-medium tracking-wider uppercase">
                    {events[0].type}
                  </span>
                </div>

                <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-extralight text-white mb-6">
                  {events[0].title}
                </h3>

                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center gap-2 text-white/60">
                    <Calendar size={18} className="text-amber-400/60" />
                    <span className="text-sm">{events[0].date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/60">
                    <Clock size={18} className="text-amber-400/60" />
                    <span className="text-sm">{events[0].time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/60">
                    <MapPin size={18} className="text-amber-400/60" />
                    <span className="text-sm">{events[0].location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/60">
                    <Users size={18} className="text-amber-400/60" />
                    <span className="text-sm">{events[0].attendees} asistentes</span>
                  </div>
                </div>

                <motion.a
                  href="#"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-[#0a0f1c] font-medium rounded-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Reservar mi lugar
                  <ArrowRight size={18} />
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other Events Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {events.slice(1).map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden"
            >
              {/* Background */}
              <div className="absolute inset-0">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080c15] via-[#080c15]/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative p-6 min-h-[320px] flex flex-col justify-end">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-4 w-fit">
                  <span className="text-white/80 text-xs font-medium">{event.type}</span>
                </div>

                <h3 className="text-xl font-medium text-white mb-4 group-hover:text-amber-300 transition-colors">
                  {event.title}
                </h3>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-white/50 text-sm">
                    <Calendar size={14} />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2 text-white/50 text-sm">
                    <MapPin size={14} />
                    {event.location}
                  </div>
                </div>

                <motion.a
                  href="#"
                  className="flex items-center gap-2 text-amber-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                  whileHover={{ x: 5 }}
                >
                  Ver detalles
                  <ArrowRight size={14} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
