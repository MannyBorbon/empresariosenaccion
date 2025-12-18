import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function HeroCorporate() {
  return (
    <section
      id="inicio"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28"
      style={{ background: '#ffffff' }}
    >
      <div className="container-custom">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-sm text-neutral-500 font-medium mb-6"
          >
            Networking Empresarial · Phoenix, Arizona
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-normal text-neutral-900 leading-[1.15] mb-8"
          >
            Construimos conexiones que generan resultados de negocio
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-neutral-600 leading-relaxed mb-10 max-w-2xl"
          >
            Empresarios en Acción reúne a más de 500 líderes empresariales en Arizona, 
            facilitando conexiones estratégicas que han generado más de $15 millones 
            en oportunidades de negocio.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-medium transition-colors"
            >
              Solicitar información
              <ArrowRight size={16} />
            </a>
            <a
              href="#nosotros"
              className="inline-flex items-center gap-2 px-6 py-3 border border-neutral-300 hover:border-neutral-400 text-neutral-700 text-sm font-medium transition-colors"
            >
              Conocer más
            </a>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-20 pt-10 border-t border-neutral-200"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: '500+', label: 'Miembros activos' },
              { value: '$15M+', label: 'Negocios facilitados' },
              { value: '10', label: 'Años de trayectoria' },
              { value: '98%', label: 'Tasa de renovación' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-serif text-neutral-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-neutral-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
