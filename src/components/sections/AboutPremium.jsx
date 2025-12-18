import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Users, Target, Award, Sparkles, ArrowUpRight } from 'lucide-react';

const values = [
  {
    icon: Users,
    title: 'Comunidad Selecta',
    description: 'Miembros cuidadosamente seleccionados que comparten visión y valores.',
  },
  {
    icon: Target,
    title: 'Resultados Medibles',
    description: 'Cada conexión tiene propósito. Cada reunión genera oportunidades.',
  },
  {
    icon: Award,
    title: 'Excelencia',
    description: 'Estándares elevados en todo lo que hacemos.',
  },
  {
    icon: Sparkles,
    title: 'Innovación',
    description: 'Métodos modernos de networking que realmente funcionan.',
  },
];

export default function AboutPremium() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="nosotros"
      ref={ref}
      className="relative py-32 md:py-48 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050508 0%, #030303 100%)' }}
    >
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Accent orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-amber-500/[0.02] blur-[100px]" />

      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left - Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px w-12 bg-gradient-to-r from-amber-500 to-transparent" />
                <span className="text-amber-400/70 text-xs font-medium tracking-[0.3em] uppercase">
                  Nuestra Esencia
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extralight text-white leading-[1.15] mb-8">
                Más que Networking.
                <br />
                <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
                  Una Filosofía.
                </span>
              </h2>

              <p className="text-lg text-white/40 font-light leading-relaxed mb-8 max-w-lg">
                Desde 2014, hemos cultivado un espacio donde empresarios visionarios 
                forjan alianzas que trascienden lo transaccional. Aquí, cada conexión 
                es una inversión en el futuro.
              </p>

              <p className="text-white/30 font-light leading-relaxed max-w-lg">
                No buscamos cantidad. Buscamos calidad. Cada miembro es seleccionado 
                por su compromiso con la excelencia y su disposición a contribuir 
                al éxito colectivo.
              </p>
            </motion.div>
          </div>

          {/* Right - Values */}
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="group p-8 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-amber-500/10 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon size={22} className="text-amber-400/80" />
                </div>
                <h3 className="text-lg font-medium text-white mb-3">{value.title}</h3>
                <p className="text-sm text-white/40 font-light leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-32 pt-16 border-t border-white/[0.04]"
        >
          <blockquote className="max-w-3xl mx-auto text-center">
            <p className="text-2xl md:text-3xl font-display font-extralight text-white/60 leading-relaxed italic">
              "Tu red es tu patrimonio más valioso. Cuídala, nútrela, y te abrirá 
              puertas que nunca imaginaste."
            </p>
            <footer className="mt-8 text-sm text-white/30 tracking-wide">
              — Filosofía Empresarios en Acción
            </footer>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
