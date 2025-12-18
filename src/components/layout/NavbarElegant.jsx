import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Nosotros', href: '#nosotros' },
  { name: 'Servicios', href: '#servicios' },
  { name: 'Comunidad', href: '#comunidad' },
  { name: 'Contacto', href: '#contacto' },
];

export default function NavbarElegant() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-[#faf9f7]/95 backdrop-blur-sm py-4 border-b border-stone-200/50' 
            : 'bg-transparent py-8'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#inicio" className="group">
              <span className="text-xl font-serif text-stone-900 tracking-tight">
                Empresarios <em className="font-normal">en Acción</em>
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-stone-600 hover:text-stone-900 tracking-wide transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
              <div className="w-px h-4 bg-stone-300" />
              <Link 
                to="/login"
                className="text-sm text-stone-600 hover:text-stone-900 tracking-wide transition-colors duration-300"
              >
                Acceder
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-stone-900"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-[#faf9f7]">
          <div className="container-custom pt-28">
            <nav className="space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-2xl font-serif text-stone-900"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="mt-12 pt-8 border-t border-stone-200">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="text-stone-600"
              >
                Acceder a mi cuenta
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
