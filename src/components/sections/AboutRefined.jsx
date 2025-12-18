import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Handshake, TrendingUp, Shield, CheckCircle, Award, Users, Building, Lightbulb, HeartHandshake } from 'lucide-react';

const values = [
  {
    icon: Handshake,
    title: 'Colaboración',
    description: 'Creemos en la fuerza del trabajo en equipo y en el apoyo genuino entre empresarios.',
  },
  {
    icon: CheckCircle,
    title: 'Compromiso',
    description: 'Nos comprometemos con el crecimiento de cada miembro y con el desarrollo de nuestra comunidad.',
  },
  {
    icon: Shield,
    title: 'Integridad',
    description: 'Actuamos con ética, honestidad y responsabilidad en todas nuestras relaciones.',
  },
  {
    icon: Lightbulb,
    title: 'Innovación',
    description: 'Promovemos ideas, prácticas y estrategias que potencien la competitividad de nuestros negocios.',
  },
  {
    icon: HeartHandshake,
    title: 'Responsabilidad Social',
    description: 'Contribuimos activamente a mejorar el entorno social y económico que nos rodea.',
  },
];

const achievements = [
  { icon: Users, value: '500+', label: 'Miembros Activos' },
  { icon: Building, value: '200+', label: 'Empresas Representadas' },
  { icon: Award, value: '10+', label: 'Años de Experiencia' },
  { icon: TrendingUp, value: '98%', label: 'Tasa de Renovación' },
];

export default function AboutRefined() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="nosotros" ref={ref} className="py-24 lg:py-32 bg-gradient-to-b from-white to-slate-50/50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#d4af37]/10 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
              <span className="text-sm font-semibold text-[#d4af37] uppercase tracking-wider">Sobre Nosotros</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#1e3a5f] mb-6 leading-tight">
              Juntos Crecemos, <br />
              <span className="text-[#d4af37]">Juntos Ganamos</span>
            </h2>
            <p className="text-lg text-[#1e3a5f]/70 leading-relaxed">
              Desde 2014, Empresarios en Acción ha sido el punto de encuentro para líderes empresariales 
              que entienden el valor de las relaciones genuinas y el crecimiento compartido.
            </p>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 rounded-2xl border border-[#1e3a5f]/5 shadow-lg shadow-[#1e3a5f]/5 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/5 rounded-bl-[100px] -mr-8 -mt-8 transition-transform group-hover:scale-110" />
            <div className="w-12 h-12 bg-[#1e3a5f] rounded-xl flex items-center justify-center mb-6 relative z-10">
              <Target className="text-[#d4af37]" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-[#1e3a5f] mb-4 relative z-10">Nuestra Misión</h3>
            <p className="text-[#1e3a5f]/70 leading-relaxed relative z-10">
              Fomentar el crecimiento y fortalecimiento de los negocios de nuestros miembros a través del apoyo mutuo, 
              la colaboración estratégica y el intercambio de conocimientos, promoviendo al mismo tiempo acciones 
              que generen un impacto positivo en la comunidad.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white p-8 rounded-2xl border border-[#1e3a5f]/5 shadow-lg shadow-[#1e3a5f]/5 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#1e3a5f]/5 rounded-bl-[100px] -mr-8 -mt-8 transition-transform group-hover:scale-110" />
            <div className="w-12 h-12 bg-[#d4af37] rounded-xl flex items-center justify-center mb-6 relative z-10">
              <TrendingUp className="text-[#1e3a5f]" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-[#1e3a5f] mb-4 relative z-10">Nuestra Visión</h3>
            <p className="text-[#1e3a5f]/70 leading-relaxed relative z-10">
              Ser una red empresarial sólida, reconocida por impulsar el desarrollo integral de sus miembros, 
              promover una cultura de colaboración, y contribuir activamente al bienestar económico y social 
              de nuestra comunidad.
            </p>
          </motion.div>
        </div>

        {/* Philosophy Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-[#1e3a5f] rounded-3xl p-8 lg:p-12 text-white mb-20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl -ml-32 -mb-32" />
          
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-serif font-bold mb-8 text-[#d4af37]">Nuestra Filosofía</h3>
            <div className="space-y-6 text-white/80 leading-relaxed text-lg">
              <p>
                En nuestra organización creemos firmemente que el desarrollo empresarial sostenible solo es posible 
                cuando se construye sobre una base sólida de principios compartidos y propósito común. Nos guiamos por 
                la convicción de que la <strong className="text-white">colaboración</strong> es el motor que impulsa el crecimiento colectivo; 
                que el <strong className="text-white">compromiso</strong> con nuestros miembros y con la comunidad fortalece los vínculos que nos unen; 
                y que la <strong className="text-white">integridad</strong> es esencial para generar confianza y construir relaciones duraderas.
              </p>
              <p>
                Fomentamos una cultura de <strong className="text-white">innovación</strong>, entendiendo que la mejora continua y la apertura al cambio 
                son clave para enfrentar los desafíos del entorno empresarial actual. Al mismo tiempo, asumimos con convicción 
                nuestra <strong className="text-white">responsabilidad social</strong>, trabajando activamente por el bienestar de la comunidad.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {achievements.map((item, index) => (
            <div 
              key={index}
              className="relative p-6 bg-white rounded-2xl border border-[#1e3a5f]/5 shadow-sm hover:shadow-lg hover:border-[#d4af37]/20 transition-all group text-center"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                <item.icon size={22} className="text-[#d4af37]" />
              </div>
              <p className="text-3xl font-bold text-[#1e3a5f] mb-1">{item.value}</p>
              <p className="text-sm text-[#1e3a5f]/50">{item.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Values grid */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-serif font-bold text-[#1e3a5f]">Nuestros Valores</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className={`group p-6 rounded-2xl bg-white border border-[#1e3a5f]/5 hover:border-[#d4af37]/30 hover:shadow-lg transition-all ${
                index >= 3 ? 'lg:col-span-1 lg:last:col-start-auto' : ''
              }`}
            >
              <div className="w-14 h-14 bg-[#1e3a5f] rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#d4af37] transition-colors">
                <value.icon size={24} className="text-[#d4af37] group-hover:text-[#1e3a5f] transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-[#1e3a5f] mb-2">
                {value.title}
              </h3>
              <p className="text-[#1e3a5f]/50 text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
