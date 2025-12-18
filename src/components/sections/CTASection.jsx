import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Sparkles, Check } from 'lucide-react';

const benefits = [
  'Acceso a más de 500 empresarios',
  'Eventos exclusivos mensuales',
  'Sistema de referidos premium',
  'Directorio VIP de miembros',
  'Herramientas de marketing',
  'Soporte prioritario 24/7',
];

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #080c15 0%, #0a1020 100%)' }}
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] rounded-full bg-amber-500/[0.03] blur-[120px]" />
      </div>

      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

      <div className="container-custom relative">
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden">
            {/* Card background */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent" />
            <div className="absolute inset-0 bg-[#0a0f1c]/80" />
            <div className="absolute inset-[1px] rounded-3xl bg-gradient-to-br from-white/[0.05] to-transparent" />

            {/* Content */}
            <div className="relative p-12 md:p-16 lg:p-20">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left - Text */}
                <div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-8"
                  >
                    <Sparkles size={14} className="text-amber-400" />
                    <span className="text-amber-400 text-xs font-medium tracking-wider uppercase">
                      Membresía Exclusiva
                    </span>
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-3xl md:text-4xl lg:text-5xl font-display font-extralight text-white leading-tight mb-6"
                  >
                    ¿Listo para
                    <br />
                    <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
                      Transformar tu Red?
                    </span>
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-lg text-white/40 font-light mb-8"
                  >
                    Únete a la comunidad de networking más exclusiva de Arizona 
                    y comienza a ver resultados desde el primer mes.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex flex-wrap gap-4"
                  >
                    <motion.a
                      href="#contacto"
                      className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-[#0a0f1c] font-medium rounded-full"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Solicitar Membresía
                      <ArrowRight size={18} />
                    </motion.a>

                    <motion.a
                      href="#servicios"
                      className="inline-flex items-center gap-3 px-8 py-4 border border-white/10 text-white/60 hover:text-white hover:border-white/20 rounded-full transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Ver Beneficios
                    </motion.a>
                  </motion.div>
                </div>

                {/* Right - Benefits */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="lg:pl-8"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {benefits.map((benefit, index) => (
                      <motion.div
                        key={benefit}
                        initial={{ opacity: 0, y: 10 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
                        className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.03]"
                      >
                        <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                          <Check size={12} className="text-amber-400" />
                        </div>
                        <span className="text-sm text-white/60 font-light">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 pt-8 border-t border-white/[0.05]">
                    <div className="flex items-center gap-4">
                      <div className="flex -space-x-3">
                        {['MG', 'CR', 'AM', 'RS'].map((initials, i) => (
                          <div
                            key={initials}
                            className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center border-2 border-[#0a0f1c] text-xs font-medium text-[#0a0f1c]"
                          >
                            {initials}
                          </div>
                        ))}
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">+500 miembros</p>
                        <p className="text-white/40 text-xs">ya son parte de la comunidad</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
