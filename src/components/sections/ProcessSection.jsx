import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { UserPlus, Users, Handshake, TrendingUp, ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Solicita tu Membresía',
    description: 'Completa tu aplicación y cuéntanos sobre tu negocio. Evaluamos cada solicitud para mantener la calidad de nuestra comunidad.',
  },
  {
    number: '02',
    icon: Users,
    title: 'Únete a la Comunidad',
    description: 'Una vez aprobado, recibirás acceso completo a eventos, directorio de miembros y todas las herramientas exclusivas.',
  },
  {
    number: '03',
    icon: Handshake,
    title: 'Conecta y Colabora',
    description: 'Participa en reuniones semanales, forma alianzas estratégicas y comienza a intercambiar referidos con otros miembros.',
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Crece tu Negocio',
    description: 'Observa cómo tu red se convierte en tu mayor activo. Más conexiones significan más oportunidades de crecimiento.',
  },
];

export default function ProcessSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  return (
    <section
      ref={containerRef}
      className="relative py-32 md:py-40 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a1020 0%, #080c15 100%)' }}
    >
      {/* Background elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/[0.02]" />

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-500/50" />
            <span className="text-amber-400/70 text-xs font-medium tracking-[0.3em] uppercase">
              El Proceso
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-500/50" />
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extralight text-white leading-tight mb-6">
            Tu Camino hacia el
            <br />
            <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
              Éxito
            </span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative max-w-4xl mx-auto">
          {/* Animated line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/[0.03] -translate-x-1/2">
            <motion.div
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-amber-500 to-amber-500/0"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-16 md:space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative flex items-start gap-8 md:gap-16 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Number indicator */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-[#080c15] border border-amber-500/30 flex items-center justify-center z-10">
                  <span className="text-amber-400 font-display text-lg">{step.number}</span>
                </div>

                {/* Content */}
                <div className={`flex-1 pl-24 md:pl-0 ${index % 2 === 0 ? 'md:pr-24 md:text-right' : 'md:pl-24'}`}>
                  <div className={`inline-flex items-center gap-3 mb-4 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center">
                      <step.icon size={22} className="text-amber-400/60" />
                    </div>
                    <h3 className="text-xl font-medium text-white">{step.title}</h3>
                  </div>
                  <p className="text-white/40 font-light leading-relaxed max-w-md">
                    {step.description}
                  </p>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-24"
        >
          <motion.a
            href="#contacto"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-[#0a0f1c] font-medium rounded-full"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Comenzar Ahora
            <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
