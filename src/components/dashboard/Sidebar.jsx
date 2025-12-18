import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Bell,
  MessageSquare,
  BarChart3,
  Megaphone,
  Globe,
  Palette,
  CreditCard,
  HelpCircle,
  Trophy,
  Newspaper,
  Share2,
  Target,
  BookOpen,
  DollarSign,
} from 'lucide-react';

const adminMenuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: Users, label: 'Miembros', path: '/admin/miembros', badge: 3 },
  { icon: Calendar, label: 'Eventos', path: '/admin/eventos' },
  { icon: Newspaper, label: 'Noticias', path: '/admin/noticias' },
  { icon: DollarSign, label: 'Comisiones', path: '/admin/comisiones' },
  { icon: BarChart3, label: 'Reportes', path: '/admin/reportes' },
  { icon: Settings, label: 'Configuración', path: '/admin/configuracion' },
];

const memberMenuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/perfil' },
  { icon: FileText, label: 'Feed', path: '/perfil/feed', badge: 'Nuevo' },
  { icon: Users, label: 'Mi Perfil', path: '/perfil/mi-perfil' },
  { icon: Share2, label: 'Mi Red', path: '/perfil/mi-red' },
  { icon: Target, label: 'CRM', path: '/perfil/crm' },
  { icon: BookOpen, label: 'Academia', path: '/perfil/academia' },
  { icon: Palette, label: 'Toolbox', path: '/perfil/toolbox' },
  { icon: Trophy, label: 'Logros', path: '/perfil/logros' },
  { icon: Calendar, label: 'Eventos', path: '/perfil/eventos' },
  { icon: MessageSquare, label: 'Mensajes', path: '/perfil/mensajes', badge: 3 },
  { icon: Settings, label: 'Configuración', path: '/perfil/configuracion' },
];

export default function Sidebar({ isAdmin = false }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const menuItems = isAdmin ? adminMenuItems : memberMenuItems;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-0 top-0 h-screen bg-dark-900 border-r border-white/5 z-40 flex flex-col"
    >
      {/* Header */}
      <div className="p-4 border-b border-white/5">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center flex-shrink-0">
            <span className="font-display font-bold text-lg text-dark-950">EA</span>
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <p className="font-heading font-bold text-sm text-white leading-none">Empresarios</p>
                <p className="font-heading text-xs text-gold-500 leading-none">en Acción</p>
              </motion.div>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center flex-shrink-0">
            <span className="font-bold text-sm text-white">
              {user?.initials || user?.name?.charAt(0) || 'U'}
            </span>
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="flex-1 min-w-0"
              >
                <p className="font-heading font-semibold text-sm text-white truncate">{user?.name}</p>
                <p className="text-xs text-gray-400 truncate">{user?.role === 'admin' ? 'Administrador' : user?.company}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${
                    isActive
                      ? 'bg-gold-500/10 text-gold-500'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <item.icon size={20} className="flex-shrink-0" />
                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className="font-medium text-sm"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {item.badge && !isCollapsed && (
                    <span className="ml-auto px-2 py-0.5 rounded-full bg-gold-500 text-dark-950 text-xs font-bold">
                      {item.badge}
                    </span>
                  )}
                  {item.badge && isCollapsed && (
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-gold-500" />
                  )}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gold-500 rounded-r-full"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-white/5 space-y-1">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 w-full"
        >
          <LogOut size={20} className="flex-shrink-0" />
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="font-medium text-sm"
              >
                Cerrar Sesión
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* Collapse Toggle */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex items-center justify-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all duration-200 w-full"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="font-medium text-sm"
              >
                Colapsar
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}
