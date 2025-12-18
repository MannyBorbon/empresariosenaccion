import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, LogIn, ArrowRight } from 'lucide-react';

const navLinks = [
  { name: 'Inicio', href: '#inicio' },
  { name: 'Nosotros', href: '#nosotros' },
  { name: 'Servicios', href: '#servicios' },
  { name: 'Eventos', href: '#eventos' },
  { name: 'Comunidad', href: '#miembros' },
  { name: 'Contacto', href: '#contacto' },
];

export default function NavbarPremium() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = navLinks.map(link => link.href.substring(1));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled 
            ? 'py-4' 
            : 'py-6'
        }`}
      >
        {/* Background blur */}
        <motion.div
          className="absolute inset-0 bg-[#030303]/95 backdrop-blur-2xl border-b border-white/[0.02]"
          initial={{ opacity: 0 }}
          animate={{ opacity: scrolled ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        />

        <div className="container-custom relative">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.a 
              href="#inicio"
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                  <span className="font-display font-bold text-[#0a0f1c] text-sm">EA</span>
                </div>
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-lg bg-amber-500/50 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
              </div>
              <div className="hidden sm:block">
                <p className="font-heading font-medium text-white text-sm tracking-[0.1em]">EMPRESARIOS</p>
                <p className="font-heading text-[9px] text-amber-400/60 tracking-[0.2em]">EN ACCIÓN</p>
              </div>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="relative px-5 py-2 group"
                >
                  <span className={`text-sm font-light tracking-wide transition-colors duration-300 ${
                    activeSection === link.href.substring(1)
                      ? 'text-white'
                      : 'text-white/40 group-hover:text-white/80'
                  }`}>
                    {link.name}
                  </span>
                  
                  {/* Active indicator */}
                  {activeSection === link.href.substring(1) && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-amber-400"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </motion.a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <Link to="/login">
                <motion.button
                  className="flex items-center gap-2 px-4 py-2 text-white/40 hover:text-white text-sm font-light transition-colors"
                  whileHover={{ x: 3 }}
                >
                  <LogIn size={16} />
                  <span>Ingresar</span>
                </motion.button>
              </Link>
              
              <motion.a
                href="#contacto"
                className="relative group px-6 py-2.5 overflow-hidden rounded-full"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Button background */}
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full" />
                
                {/* Shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
                
                <span className="relative flex items-center gap-2 text-[#0a0f1c] text-sm font-medium">
                  Membresía
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-white"
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#080c15]/95 backdrop-blur-xl"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-[#0a0f1c] border-l border-white/[0.05] p-8 pt-24"
            >
              <nav className="space-y-2">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setIsOpen(false)}
                    className={`block py-4 text-2xl font-display font-extralight border-b border-white/[0.03] ${
                      activeSection === link.href.substring(1)
                        ? 'text-amber-400'
                        : 'text-white/60'
                    }`}
                  >
                    {link.name}
                  </motion.a>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-12 space-y-4"
              >
                <a
                  href="#contacto"
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-[#0a0f1c] text-center font-medium rounded-full"
                >
                  Solicitar Membresía
                </a>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-4 border border-white/10 text-white/60 text-center font-light rounded-full"
                >
                  Ingresar
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
