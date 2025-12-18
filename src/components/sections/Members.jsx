import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  Linkedin, 
  Globe, 
  Mail, 
  ArrowRight,
  Quote,
  Star,
  Building2,
  Sparkles
} from 'lucide-react';

const members = [
  {
    id: 1,
    name: 'María García',
    role: 'CEO & Fundadora',
    company: 'García Marketing Solutions',
    image: null,
    initials: 'MG',
    bio: 'Especialista en marketing digital con más de 15 años de experiencia ayudando a empresas a crecer.',
    linkedin: '#',
    website: '#',
    featured: true,
  },
  {
    id: 2,
    name: 'Carlos Rodríguez',
    role: 'Director General',
    company: 'Rodríguez Construction',
    image: null,
    initials: 'CR',
    bio: 'Líder en la industria de la construcción con proyectos residenciales y comerciales en todo Arizona.',
    linkedin: '#',
    website: '#',
    featured: true,
  },
  {
    id: 3,
    name: 'Ana Martínez',
    role: 'Fundadora',
    company: 'Bella Vida Spa',
    image: null,
    initials: 'AM',
    bio: 'Emprendedora apasionada por el bienestar y la belleza, con una cadena de spas exitosa.',
    linkedin: '#',
    website: '#',
    featured: true,
  },
  {
    id: 4,
    name: 'Roberto Sánchez',
    role: 'Presidente',
    company: 'Sánchez Auto Group',
    image: null,
    initials: 'RS',
    bio: 'Empresario automotriz con más de 20 años en la industria y múltiples concesionarias.',
    linkedin: '#',
    website: '#',
    featured: false,
  },
  {
    id: 5,
    name: 'Laura Hernández',
    role: 'CEO',
    company: 'Tech Solutions AZ',
    image: null,
    initials: 'LH',
    bio: 'Innovadora en tecnología, ayudando a empresas a digitalizarse y optimizar procesos.',
    linkedin: '#',
    website: '#',
    featured: false,
  },
  {
    id: 6,
    name: 'Miguel Torres',
    role: 'Director',
    company: 'Torres Real Estate',
    image: null,
    initials: 'MT',
    bio: 'Experto en bienes raíces comerciales y residenciales en el área metropolitana de Phoenix.',
    linkedin: '#',
    website: '#',
    featured: false,
  },
];

const testimonials = [
  {
    id: 1,
    quote: 'Empresarios en Acción transformó mi negocio. Las conexiones que he hecho aquí son invaluables.',
    author: 'María García',
    role: 'CEO, García Marketing',
    rating: 5,
  },
  {
    id: 2,
    quote: 'La mentoría y el apoyo de esta comunidad me ayudaron a duplicar mis ingresos en un año.',
    author: 'Carlos Rodríguez',
    role: 'Director, Rodríguez Construction',
    rating: 5,
  },
  {
    id: 3,
    quote: 'No solo encontré socios de negocios, encontré una familia de empresarios que se apoyan mutuamente.',
    author: 'Ana Martínez',
    role: 'Fundadora, Bella Vida Spa',
    rating: 5,
  },
];

export default function Members() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <section id="miembros" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-primary-950/20 to-dark-950">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-primary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container-custom" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-sm font-medium mb-6">
            <Sparkles size={16} />
            Nuestra Comunidad
          </span>
          <h2 className="heading-lg text-white mb-6">
            Conoce a Nuestros <span className="gradient-text">Miembros</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Una comunidad diversa de empresarios exitosos que comparten 
            conocimiento, experiencias y oportunidades.
          </p>
        </motion.div>

        {/* Featured Members */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {members.slice(0, 6).map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group"
            >
              <div className="relative glass-card p-6 h-full hover:bg-white/10 transition-all duration-500">
                {/* Featured Badge */}
                {member.featured && (
                  <div className="absolute top-4 right-4">
                    <Star size={16} className="text-gold-500 fill-gold-500" />
                  </div>
                )}

                {/* Avatar */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center shadow-gold group-hover:scale-110 transition-transform duration-300">
                      <span className="font-display font-bold text-xl text-dark-950">
                        {member.initials}
                      </span>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500 border-2 border-dark-900" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading font-bold text-lg text-white truncate group-hover:text-gold-500 transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-gold-500 text-sm">{member.role}</p>
                    <div className="flex items-center gap-1.5 text-gray-400 text-sm mt-1">
                      <Building2 size={14} />
                      <span className="truncate">{member.company}</span>
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <p className="text-gray-400 text-sm leading-relaxed mb-5 line-clamp-3">
                  {member.bio}
                </p>

                {/* Social Links */}
                <div className="flex items-center gap-2">
                  <motion.a
                    href={member.linkedin}
                    className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-blue-500 hover:border-blue-500 hover:text-white transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Linkedin size={16} />
                  </motion.a>
                  <motion.a
                    href={member.website}
                    className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-gold-500 hover:border-gold-500 hover:text-dark-950 transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Globe size={16} />
                  </motion.a>
                  <motion.a
                    href={`mailto:contact@${member.company.toLowerCase().replace(/\s+/g, '')}.com`}
                    className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:border-primary-500 hover:text-white transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Mail size={16} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative"
        >
          <div className="glass-card p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              {/* Left - Quote */}
              <div className="relative">
                <Quote size={48} className="text-gold-500/20 mb-4" />
                <motion.p
                  key={activeTestimonial}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-xl lg:text-2xl text-white font-display leading-relaxed mb-6"
                >
                  "{testimonials[activeTestimonial].quote}"
                </motion.p>
                <motion.div
                  key={`author-${activeTestimonial}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <p className="font-heading font-bold text-white">
                    {testimonials[activeTestimonial].author}
                  </p>
                  <p className="text-gold-500 text-sm">
                    {testimonials[activeTestimonial].role}
                  </p>
                  <div className="flex items-center gap-1 mt-2">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                      <Star key={i} size={16} className="text-gold-500 fill-gold-500" />
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Right - Navigation */}
              <div className="flex flex-col items-center lg:items-end gap-6">
                <div className="flex gap-3">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveTestimonial(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        activeTestimonial === index
                          ? 'bg-gold-500 w-8'
                          : 'bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  ))}
                </div>
                <motion.a
                  href="#contacto"
                  className="btn-primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Únete a Nosotros
                    <ArrowRight size={18} />
                  </span>
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { value: '500+', label: 'Miembros Activos' },
            { value: '150+', label: 'Empresas Representadas' },
            { value: '50+', label: 'Industrias' },
            { value: '$10M+', label: 'En Negocios Generados' },
          ].map((stat, index) => (
            <div key={stat.label} className="text-center p-6 glass-card">
              <p className="font-display font-bold text-3xl lg:text-4xl gradient-text mb-2">
                {stat.value}
              </p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
