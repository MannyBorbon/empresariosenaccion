import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, LogIn } from 'lucide-react';

const navLinks = [
  { name: 'Inicio', href: '#inicio' },
  { name: 'Nosotros', href: '#nosotros' },
  { name: 'Servicios', href: '#servicios' },
  { name: 'Eventos', href: '#eventos' },
  { name: 'Contacto', href: '#contacto' },
];

export default function NavbarProfessional() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5 py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#inicio" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-amber-500 flex items-center justify-center">
                <span className="font-display font-bold text-black text-sm">EA</span>
              </div>
              <div className="hidden sm:block">
                <p className="font-medium text-white text-sm">Empresarios en Acción</p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <Link 
                to="/login"
                className="text-sm text-white/60 hover:text-white transition-colors duration-200"
              >
                Ingresar
              </Link>
              <a
                href="#contacto"
                className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-black text-sm font-medium rounded transition-colors duration-200"
              >
                Contactar
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-white"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden bg-[#0a0a0a]"
          >
            <div className="container-custom pt-24">
              <nav className="space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-4 text-xl text-white/80 hover:text-white border-b border-white/5 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
              <div className="mt-8 space-y-4">
                <a
                  href="#contacto"
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-4 bg-amber-500 text-black text-center font-medium rounded"
                >
                  Contactar
                </a>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-4 border border-white/10 text-white text-center rounded"
                >
                  Ingresar
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
