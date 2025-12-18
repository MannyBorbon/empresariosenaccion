import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function HeroElegant() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center"
      style={{ background: '#faf9f7' }}
    >
      {/* Subtle texture */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="container-custom relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-16 h-px bg-amber-700/40 mx-auto mb-12"
          />

          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xs tracking-[0.3em] text-stone-500 uppercase mb-8"
          >
            Networking Empresarial · Phoenix, Arizona
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-normal text-stone-900 leading-[1.15] mb-10 tracking-tight"
          >
            Donde las conexiones
            <br />
            <em className="font-normal">se convierten en legado</em>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg text-stone-600 leading-relaxed mb-12 max-w-2xl mx-auto"
          >
            Una comunidad selecta de líderes empresariales comprometidos con 
            el crecimiento mutuo y la excelencia en los negocios.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <a
              href="#contacto"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-stone-900 text-white text-sm tracking-wide hover:bg-stone-800 transition-colors duration-300"
            >
              Solicitar membresía
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            <a
              href="#nosotros"
              className="text-sm text-stone-600 hover:text-stone-900 tracking-wide transition-colors duration-300 underline underline-offset-4 decoration-stone-300 hover:decoration-stone-900"
            >
              Conocer nuestra historia
            </a>
          </motion.div>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="w-16 h-px bg-amber-700/40 mx-auto mt-20"
          />
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20 max-w-3xl mx-auto"
        >
          <div className="grid grid-cols-4 gap-8 text-center">
            {[
              { value: '500+', label: 'Miembros' },
              { value: '$15M', label: 'En negocios' },
              { value: '10', label: 'Años' },
              { value: '98%', label: 'Renovación' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl md:text-3xl font-serif text-stone-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-stone-500 tracking-wide uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
