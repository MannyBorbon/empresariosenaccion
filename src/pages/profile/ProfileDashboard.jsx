import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAuth } from '../../context/AuthContext';
import { memberAPI } from '../../services/api';
import {
  MapPin,
  Building2,
  Globe,
  Linkedin,
  Mail,
  Phone,
  Calendar,
  Users,
  Edit3,
  Camera,
  Plus,
  Award,
  Briefcase,
  TrendingUp,
  MessageSquare,
  Star,
  ExternalLink,
  CheckCircle,
  Palette,
  Megaphone,
  Trophy,
  UserPlus,
  Zap,
  Loader2,
} from 'lucide-react';
import { getMemberLevel, calculateProgress, getNextLevel } from '../../data/achievements';

const quickActions = [
  {
    icon: Users,
    title: 'Mi Red',
    description: 'Conecta con empresarios',
    path: '/perfil/mi-red',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Trophy,
    title: 'Logros',
    description: 'Ve tu progreso y recompensas',
    path: '/perfil/logros',
    color: 'from-gold-500 to-gold-600',
  },
  {
    icon: UserPlus,
    title: 'Invitar',
    description: 'Refiere y gana puntos',
    path: '/perfil/logros', // Or a dedicated referral page
    color: 'from-green-500 to-green-600',
  },
];

// Servicios rápidos del Toolbox
const toolboxServices = [
  {
    icon: Palette,
    title: 'Diseño Rápido',
    description: 'Tarjetas, flyers, posts',
    path: '/perfil/toolbox',
    color: 'from-purple-500 to-purple-600',
    tag: 'Desde $25',
  },
  {
    icon: Globe,
    title: 'Website',
    description: 'Tu sitio web profesional',
    path: '/perfil/website',
    color: 'from-cyan-500 to-cyan-600',
    tag: 'Desde $499',
  },
  {
    icon: Megaphone,
    title: 'Marketing',
    description: 'Redes, ads, SEO',
    path: '/perfil/marketing',
    color: 'from-orange-500 to-orange-600',
    tag: 'Desde $199',
  },
  {
    icon: Camera,
    title: 'Foto & Video',
    description: 'Contenido profesional',
    path: '/perfil/toolbox',
    color: 'from-pink-500 to-pink-600',
    tag: 'Desde $199',
  },
];

export default function ProfileDashboard() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    points: 0,
    connections: 0,
    referrals: 0,
    events_attended: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      const data = await memberAPI.getDashboardStats();
      if (data) {
        setStats(data.stats);
        setRecentActivity(data.recent_activity || []);
      }
    } catch (error) {
      console.error("Error loading dashboard stats:", error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const currentLevel = getMemberLevel(stats.points);
  const nextLevel = getNextLevel(stats.points);
  const progress = calculateProgress(stats.points);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-gold-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-950">
      <Sidebar isAdmin={false} />
      
      <div className="ml-[280px]">
        <DashboardHeader 
          title="Mi Perfil" 
          subtitle="Gestiona tu perfil y conecta con otros empresarios"
        />

        <main className="p-6">
          {/* Level Progress Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-4 mb-6"
          >
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${currentLevel.color} flex items-center justify-center`}>
                <span className="text-2xl">{currentLevel.icon}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-heading font-bold text-white">{currentLevel.name}</span>
                    <span className="text-gold-500 font-semibold">{stats.points.toLocaleString()} pts</span>
                  </div>
                  {nextLevel && (
                    <span className="text-sm text-gray-400">
                      {nextLevel.minPoints - stats.points} pts para {nextLevel.name} {nextLevel.icon}
                    </span>
                  )}
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1 }}
                    className={`h-full bg-gradient-to-r ${currentLevel.color} rounded-full`}
                  />
                </div>
              </div>
              <Link to="/perfil/logros" className="btn-secondary py-2 px-4 text-sm">
                <Trophy size={16} />
                Ver Logros
              </Link>
            </div>
          </motion.div>

          {/* Profile Header Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card overflow-hidden mb-6"
          >
            {/* Cover */}
            <div className="h-32 bg-gradient-to-r from-primary-900 via-primary-800 to-primary-900 relative">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml,...')] opacity-10" />
              <button className="absolute top-4 right-4 p-2 rounded-lg bg-black/20 hover:bg-black/40 transition-colors">
                <Camera size={18} className="text-white" />
              </button>
            </div>

            {/* Profile Info */}
            <div className="px-6 pb-6">
              <div className="flex flex-col lg:flex-row lg:items-end gap-6 -mt-12">
                {/* Avatar */}
                <div className="relative">
                  <div className={`w-28 h-28 rounded-2xl bg-gradient-to-br ${currentLevel.color} flex items-center justify-center border-4 border-dark-900 shadow-gold overflow-hidden`}>
                    {user?.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                        <span className="font-display font-bold text-4xl text-white">
                        {user?.initials || 'U'}
                        </span>
                    )}
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 rounded-lg bg-gold-500 flex items-center justify-center hover:bg-gold-400 transition-colors">
                    <Camera size={14} className="text-dark-950" />
                  </button>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-dark-900 flex items-center justify-center text-lg">
                    {currentLevel.icon}
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                      <h1 className="font-heading font-bold text-2xl text-white flex items-center gap-2">
                        {user?.name}
                        <CheckCircle size={20} className="text-blue-400" />
                      </h1>
                      <p className="text-gold-500 font-medium">{user?.title || 'Miembro'}</p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                        {user?.company && (
                            <span className="flex items-center gap-1">
                            <Building2 size={14} />
                            {user?.company}
                            </span>
                        )}
                        {user?.location && (
                            <span className="flex items-center gap-1">
                            <MapPin size={14} />
                            {user?.location}
                            </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Link
                        to="/perfil/mi-perfil"
                        className="btn-secondary py-2.5 px-5 flex items-center gap-2"
                      >
                        <Edit3 size={16} />
                        Editar Perfil
                      </Link>
                      <button
                        className="btn-primary py-2.5 px-5 flex items-center gap-2"
                        onClick={() => {/* Share logic */}}
                      >
                        <Plus size={16} />
                        Compartir
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mt-6 pt-6 border-t border-white/5">
                <Link to="/perfil/mi-red" className="text-center hover:bg-white/5 rounded-xl p-2 transition-colors">
                  <p className="font-heading font-bold text-2xl text-white">{stats.connections}</p>
                  <p className="text-sm text-gray-400">Conexiones</p>
                </Link>
                <div className="text-center p-2">
                  <p className="font-heading font-bold text-2xl text-white">{stats.events_attended}</p>
                  <p className="text-sm text-gray-400">Eventos</p>
                </div>
                <div className="text-center p-2">
                  <p className="font-heading font-bold text-2xl text-green-400">{stats.referrals}</p>
                  <p className="text-sm text-gray-400">Referidos</p>
                </div>
                <Link to="/perfil/logros" className="text-center hover:bg-white/5 rounded-xl p-2 transition-colors">
                  <p className="font-heading font-bold text-2xl text-gold-500">{stats.points.toLocaleString()}</p>
                  <p className="text-sm text-gray-400">Puntos</p>
                </Link>
                <div className="text-center p-2">
                  <p className="font-heading font-bold text-2xl text-white">5.0</p>
                  <p className="text-sm text-gray-400 flex items-center justify-center gap-1">
                    <Star size={12} className="text-gold-500 fill-gold-500" />
                    Rating
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              {/* About */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-card p-6"
              >
                <h2 className="font-heading font-bold text-lg text-white mb-4">Acerca de</h2>
                <p className="text-gray-400 text-sm leading-relaxed">{user?.bio || 'Sin biografía aún.'}</p>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-6"
              >
                <h2 className="font-heading font-bold text-lg text-white mb-4">Contacto</h2>
                <div className="space-y-3">
                  {user?.email && (
                    <a href={`mailto:${user.email}`} className="flex items-center gap-3 text-gray-400 hover:text-gold-500 transition-colors">
                        <Mail size={18} />
                        <span className="text-sm">{user.email}</span>
                    </a>
                  )}
                  {user?.phone && (
                    <a href={`tel:${user.phone}`} className="flex items-center gap-3 text-gray-400 hover:text-gold-500 transition-colors">
                        <Phone size={18} />
                        <span className="text-sm">{user.phone}</span>
                    </a>
                  )}
                  {user?.website && (
                    <a href={user.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-400 hover:text-gold-500 transition-colors">
                        <Globe size={18} />
                        <span className="text-sm">{user.website}</span>
                        <ExternalLink size={12} />
                    </a>
                  )}
                  {user?.linkedin && (
                    <a href={user.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-400 hover:text-gold-500 transition-colors">
                        <Linkedin size={18} />
                        <span className="text-sm">LinkedIn</span>
                        <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </motion.div>

              {/* Skills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-card p-6"
              >
                <h2 className="font-heading font-bold text-lg text-white mb-4">Habilidades</h2>
                <div className="flex flex-wrap gap-2">
                  {/* Mock skills if none exist, or user.skills */}
                  {(user?.skills && user.skills.length > 0 ? user.skills : ['Liderazgo', 'Gestión']).map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-full bg-primary-500/20 text-primary-300 text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-6"
              >
                <h2 className="font-heading font-bold text-lg text-white mb-4">Acciones Rápidas</h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {quickActions.map((action) => (
                    <Link
                      key={action.title}
                      to={action.path}
                      className="group p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all duration-300"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                        <action.icon size={24} className="text-white" />
                      </div>
                      <h3 className="font-heading font-semibold text-white mb-1">{action.title}</h3>
                      <p className="text-xs text-gray-400">{action.description}</p>
                    </Link>
                  ))}
                </div>
              </motion.div>

              {/* Toolbox Services */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="glass-card p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-heading font-bold text-lg text-white flex items-center gap-2">
                    <Zap size={20} className="text-gold-500" />
                    Toolbox - Servicios
                  </h2>
                  <Link to="/perfil/toolbox" className="text-sm text-gold-500 hover:text-gold-400">
                    Ver todos →
                  </Link>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {toolboxServices.map((service) => (
                    <Link
                      key={service.title}
                      to={service.path}
                      className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-gold-500/20 transition-all duration-300"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        <service.icon size={22} className="text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-heading font-semibold text-white text-sm">{service.title}</h3>
                        <p className="text-xs text-gray-400 truncate">{service.description}</p>
                      </div>
                      <span className="px-2 py-1 rounded-full bg-gold-500/10 text-gold-500 text-xs font-medium whitespace-nowrap">
                        {service.tag}
                      </span>
                    </Link>
                  ))}
                </div>
              </motion.div>

              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-card p-6"
              >
                <h2 className="font-heading font-bold text-lg text-white mb-4">Actividad Reciente</h2>
                {recentActivity.length === 0 ? (
                    <p className="text-gray-500 text-sm">No hay actividad reciente.</p>
                ) : (
                    <div className="space-y-4">
                    {recentActivity.map((activity, index) => (
                        <div key={index} className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            activity.type === 'connection' ? 'bg-blue-500/20' :
                            activity.type === 'event' ? 'bg-purple-500/20' :
                            activity.type === 'points' ? 'bg-gold-500/20' :
                            'bg-green-500/20'
                        }`}>
                            {activity.type === 'connection' && <Users size={18} className="text-blue-400" />}
                            {activity.type === 'event' && <Calendar size={18} className="text-purple-400" />}
                            {activity.type === 'points' && <Award size={18} className="text-gold-500" />}
                            {activity.type === 'toolbox' && <Briefcase size={18} className="text-green-400" />}
                        </div>
                        <div className="flex-1">
                            <p className="text-sm text-white">{activity.text}</p>
                            <p className="text-xs text-gray-500">{new Date(activity.time).toLocaleDateString()}</p>
                        </div>
                        </div>
                    ))}
                    </div>
                )}
              </motion.div>

              {/* Member Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass-card p-6"
              >
                <h2 className="font-heading font-bold text-lg text-white mb-4">Información de Membresía</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-400 mb-1">Miembro desde</p>
                    <p className="font-heading font-semibold text-white">{user?.member_since || new Date().getFullYear()}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-400 mb-1">Industria</p>
                    <p className="font-heading font-semibold text-white">{user?.industry || 'Sin definir'}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-400 mb-1">Tipo de Membresía</p>
                    <p className="font-heading font-semibold text-gold-500 uppercase">{user?.plan || 'Standard'}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-400 mb-1">Próxima Renovación</p>
                    <p className="font-heading font-semibold text-white">Dic {new Date().getFullYear() + 1}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
