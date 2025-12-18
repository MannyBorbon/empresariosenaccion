import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Star
} from 'lucide-react';

const events = [
  {
    id: 1,
    title: 'Reunión Mensual de Networking',
    description: 'Conecta con empresarios locales, comparte experiencias y forma alianzas estratégicas en nuestra reunión mensual.',
    date: '3 de Diciembre, 2024',
    time: '9:00 AM - 12:00 PM',
    location: '2340 Grand Ave. Suite 7, Phoenix, AZ',
    attendees: 47,
    category: 'Networking',
    featured: true,
    image: null,
  },
  {
    id: 2,
    title: 'Taller: Marketing Digital para PyMEs',
    description: 'Aprende estrategias efectivas de marketing digital para hacer crecer tu negocio en el mundo online.',
    date: '10 de Diciembre, 2024',
    time: '6:00 PM - 9:00 PM',
    location: 'Centro de Convenciones Phoenix',
    attendees: 85,
    category: 'Taller',
    featured: false,
  },
  {
    id: 3,
    title: 'Conferencia: Liderazgo Empresarial',
    description: 'Descubre las claves del liderazgo efectivo con speakers internacionales y casos de éxito reales.',
    date: '15 de Diciembre, 2024',
    time: '10:00 AM - 4:00 PM',
    location: 'Hotel Marriott Phoenix',
    attendees: 120,
    category: 'Conferencia',
    featured: false,
  },
  {
    id: 4,
    title: 'Cena de Gala Anual',
    description: 'Celebra los logros del año junto a toda la comunidad de Empresarios en Acción en nuestra gala exclusiva.',
    date: '20 de Diciembre, 2024',
    time: '7:00 PM - 11:00 PM',
    location: 'The Phoenician Resort',
    attendees: 200,
    category: 'Gala',
    featured: true,
  },
];

const categories = ['Todos', 'Networking', 'Taller', 'Conferencia', 'Gala'];

export default function Events() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filteredEvents = activeCategory === 'Todos' 
    ? events 
    : events.filter(event => event.category === activeCategory);

  return (
    <section id="eventos" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-950">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container-custom" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-sm font-medium mb-6">
            <Calendar size={16} />
            Próximos Eventos
          </span>
          <h2 className="heading-lg text-white mb-6">
            Eventos que <span className="gradient-text">Transforman</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Participa en nuestros eventos exclusivos diseñados para impulsar 
            tu crecimiento personal y profesional.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full font-heading font-medium text-sm transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gold-500 text-dark-950'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Events Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className={`group relative ${event.featured ? 'lg:col-span-2' : ''}`}
            >
              <div className={`relative glass-card overflow-hidden hover:bg-white/10 transition-all duration-500 ${
                event.featured ? 'p-8 lg:p-10' : 'p-6'
              }`}>
                {/* Featured Badge */}
                {event.featured && (
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold-500/20 border border-gold-500/30">
                    <Star size={14} className="text-gold-500 fill-gold-500" />
                    <span className="text-xs font-medium text-gold-500">Destacado</span>
                  </div>
                )}

                <div className={`${event.featured ? 'lg:flex lg:gap-10' : ''}`}>
                  {/* Date Badge */}
                  <div className={`${event.featured ? 'lg:flex-shrink-0' : ''} mb-6 lg:mb-0`}>
                    <div className="inline-flex flex-col items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-700 text-dark-950">
                      <span className="text-2xl font-bold leading-none">
                        {event.date.split(' ')[0]}
                      </span>
                      <span className="text-xs font-medium uppercase">
                        {event.date.split(' ')[2].slice(0, 3)}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    {/* Category */}
                    <span className="inline-block px-3 py-1 rounded-full bg-primary-500/20 text-primary-300 text-xs font-medium mb-3">
                      {event.category}
                    </span>

                    {/* Title */}
                    <h3 className={`font-heading font-bold text-white mb-3 group-hover:text-gold-500 transition-colors duration-300 ${
                      event.featured ? 'text-2xl' : 'text-xl'
                    }`}>
                      {event.title}
                    </h3>

                    {/* Description */}
                    <p className={`text-gray-400 leading-relaxed mb-5 ${
                      event.featured ? '' : 'line-clamp-2'
                    }`}>
                      {event.description}
                    </p>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Clock size={16} className="text-gold-500" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <MapPin size={16} className="text-gold-500" />
                        {event.location}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Users size={16} className="text-gold-500" />
                        {event.attendees} asistentes
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {[...Array(Math.min(5, event.attendees))].map((_, i) => (
                          <div
                            key={i}
                            className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 border-2 border-dark-900 flex items-center justify-center text-xs font-bold text-white"
                          >
                            {String.fromCharCode(65 + i)}
                          </div>
                        ))}
                        {event.attendees > 5 && (
                          <div className="w-8 h-8 rounded-full bg-gold-500/20 border-2 border-dark-900 flex items-center justify-center text-xs font-bold text-gold-500">
                            +{event.attendees - 5}
                          </div>
                        )}
                      </div>
                      <motion.a
                        href="#contacto"
                        className="btn-primary py-3 px-6"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span className="relative z-10 flex items-center gap-2">
                          Registrarse
                          <ArrowRight size={16} />
                        </span>
                      </motion.a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <motion.a
            href="#"
            className="btn-secondary inline-flex"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Ver Todos los Eventos
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
