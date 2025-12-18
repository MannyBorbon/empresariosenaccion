import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Nosotros', href: '#nosotros' },
  { name: 'Servicios', href: '#servicios' },
  { name: 'Resultados', href: '#resultados' },
  { name: 'Contacto', href: '#contacto' },
];

export default function NavbarCorporate() {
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          scrolled 
            ? 'bg-white border-b border-neutral-200 py-4' 
            : 'bg-white py-6'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#inicio" className="flex items-center gap-3">
              <span className="text-lg font-serif font-medium text-neutral-900">
                Empresarios en Acción
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="w-px h-5 bg-neutral-200" />
              <Link 
                to="/login"
                className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                Ingresar
              </Link>
              <a
                href="#contacto"
                className="px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-medium transition-colors"
              >
                Contactar
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-neutral-900"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-white pt-20">
          <div className="container-custom">
            <nav className="space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-4 text-lg text-neutral-900 border-b border-neutral-100"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="mt-8 space-y-3">
              <a
                href="#contacto"
                onClick={() => setIsOpen(false)}
                className="block w-full py-3 bg-neutral-900 text-white text-center font-medium"
              >
                Contactar
              </a>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block w-full py-3 border border-neutral-200 text-neutral-900 text-center"
              >
                Ingresar
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
