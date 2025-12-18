import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Nosotros', href: '#nosotros' },
  { name: 'Servicios', href: '#servicios' },
  { name: 'Testimonios', href: '#testimonios' },
  { name: 'Contacto', href: '#contacto' },
];

export default function NavbarRefined() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#inicio" className="flex items-center gap-3">
              <img 
                src="/logo.png" 
                alt="Empresarios en Acción" 
                className="h-10 w-auto"
              />
              <span className="hidden sm:block text-lg font-serif font-semibold text-[#1e3a5f]">
                Empresarios en Acción
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-[#1e3a5f]/60 hover:text-[#1e3a5f] transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <Link 
                to="/login"
                className="text-sm text-[#1e3a5f]/60 hover:text-[#1e3a5f] transition-colors"
              >
                Acceder
              </Link>
              <a
                href="#contacto"
                className="px-5 py-2.5 bg-[#1e3a5f] text-white text-sm font-medium rounded-full hover:bg-[#152a45] transition-colors"
              >
                Unirse
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-[#1e3a5f]"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-white lg:hidden">
          <div className="container-custom pt-24">
            <nav className="space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-2xl font-serif text-[#1e3a5f]"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="mt-10 pt-8 border-t border-[#1e3a5f]/10 space-y-4">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="block text-[#1e3a5f]/70"
              >
                Acceder a mi cuenta
              </Link>
              <a
                href="#contacto"
                onClick={() => setMobileOpen(false)}
                className="inline-block px-8 py-4 bg-[#1e3a5f] text-white font-semibold rounded-full"
              >
                Solicitar membresía
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
