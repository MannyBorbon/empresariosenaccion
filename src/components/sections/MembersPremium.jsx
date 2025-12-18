import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Linkedin, ArrowRight, Quote } from 'lucide-react';

const members = [
  {
    id: 1,
    name: 'María García',
    role: 'CEO',
    company: 'García Marketing Solutions',
    industry: 'Marketing Digital',
    initials: 'MG',
    color: 'from-rose-400 to-rose-600',
    quote: 'El networking aquí es diferente. Es genuino.',
  },
  {
    id: 2,
    name: 'Carlos Rodríguez',
    role: 'Presidente',
    company: 'Rodríguez Construction',
    industry: 'Construcción',
    initials: 'CR',
    color: 'from-blue-400 to-blue-600',
    quote: 'Cada reunión es una oportunidad de crecimiento.',
  },
  {
    id: 3,
    name: 'Ana Martínez',
    role: 'Fundadora',
    company: 'Bella Vida Spa',
    industry: 'Salud y Belleza',
    initials: 'AM',
    color: 'from-purple-400 to-purple-600',
    quote: 'Mi red creció 10x en un año.',
  },
  {
    id: 4,
    name: 'Roberto Sánchez',
    role: 'Director General',
    company: 'Sánchez Auto Group',
    industry: 'Automotriz',
    initials: 'RS',
    color: 'from-emerald-400 to-emerald-600',
    quote: 'Inversión que se paga sola.',
  },
  {
    id: 5,
    name: 'Laura Hernández',
    role: 'CEO',
    company: 'Tech Solutions AZ',
    industry: 'Tecnología',
    initials: 'LH',
    color: 'from-amber-400 to-amber-600',
    quote: 'Conexiones que generan resultados.',
  },
  {
    id: 6,
    name: 'Miguel Torres',
    role: 'Socio Fundador',
    company: 'Torres Legal Group',
    industry: 'Legal',
    initials: 'MT',
    color: 'from-cyan-400 to-cyan-600',
    quote: 'Comunidad de primer nivel.',
  },
];

const industries = [
  'Todos',
  'Marketing',
  'Construcción',
  'Tecnología',
  'Legal',
  'Salud',
  'Automotriz',
];

export default function MembersPremium() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section
      id="miembros"
      ref={ref}
      className="relative py-32 md:py-40 overflow-hidden"
      style={{ background: '#080c15' }}
    >
      {/* Background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-amber-500/[0.015] blur-[100px]" />

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-500/50" />
            <span className="text-amber-400/70 text-xs font-medium tracking-[0.3em] uppercase">
              Comunidad
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-500/50" />
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extralight text-white leading-tight mb-6">
            Líderes que
            <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent ml-3">
              Inspiran
            </span>
          </h2>

          <p className="text-lg text-white/40 font-light max-w-2xl mx-auto">
            Una comunidad diversa de empresarios visionarios, unidos por el compromiso 
            con la excelencia y el crecimiento mutuo.
          </p>
        </motion.div>

        {/* Members Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {members.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredId(member.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative"
            >
              <div className={`
                relative p-8 rounded-2xl border transition-all duration-500 overflow-hidden
                ${hoveredId === member.id 
                  ? 'bg-white/[0.04] border-white/[0.1]' 
                  : 'bg-white/[0.02] border-white/[0.04]'}
              `}>
                {/* Hover gradient */}
                <div className={`
                  absolute inset-0 bg-gradient-to-br ${member.color} opacity-0 
                  group-hover:opacity-[0.03] transition-opacity duration-500
                `} />

                {/* Content */}
                <div className="relative">
                  <div className="flex items-start justify-between mb-6">
                    {/* Avatar */}
                    <div className={`
                      w-16 h-16 rounded-2xl bg-gradient-to-br ${member.color} 
                      flex items-center justify-center shadow-lg
                    `}>
                      <span className="text-xl font-display font-medium text-white">
                        {member.initials}
                      </span>
                    </div>

                    {/* LinkedIn */}
                    <motion.a
                      href="#"
                      className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ scale: 1.1 }}
                    >
                      <Linkedin size={18} className="text-white/40" />
                    </motion.a>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-lg font-medium text-white mb-1">{member.name}</h3>
                    <p className="text-sm text-white/40">{member.role}</p>
                    <p className="text-sm text-amber-400/60">{member.company}</p>
                  </div>

                  <div className="inline-flex px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.05] mb-6">
                    <span className="text-xs text-white/40">{member.industry}</span>
                  </div>

                  {/* Quote */}
                  <div className="pt-4 border-t border-white/[0.04]">
                    <div className="flex gap-3">
                      <Quote size={16} className="text-amber-500/30 flex-shrink-0 mt-1" />
                      <p className="text-sm text-white/30 italic font-light">
                        {member.quote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <p className="text-white/30 font-light mb-6">
            Únete a más de 500 empresarios que ya son parte de nuestra comunidad
          </p>
          <motion.a
            href="#contacto"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-[#0a0f1c] font-medium rounded-full"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Solicitar Membresía
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
