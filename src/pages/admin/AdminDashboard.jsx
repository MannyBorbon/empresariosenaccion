import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { statsAPI, membersAPI, eventsAPI, requestsAPI } from '../../services/api';
import {
  Users,
  Calendar,
  TrendingUp,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  MoreHorizontal,
  Eye,
  Loader2,
  RefreshCw,
} from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState([
    { title: 'Total Miembros', value: '...', change: '', trend: 'up', icon: Users, color: 'from-blue-500 to-blue-600' },
    { title: 'Eventos Este Mes', value: '...', change: '', trend: 'up', icon: Calendar, color: 'from-purple-500 to-purple-600' },
    { title: 'Ingresos Mensuales', value: '...', change: '', trend: 'up', icon: DollarSign, color: 'from-green-500 to-green-600' },
    { title: 'Solicitudes Pendientes', value: '...', change: '', trend: 'down', icon: FileText, color: 'from-orange-500 to-orange-600' },
  ]);
  const [recentMembers, setRecentMembers] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Cargar todas las estadísticas en paralelo
      const [statsData, membersData, eventsData, requestsData] = await Promise.all([
        statsAPI.getDashboardStats().catch(() => null),
        membersAPI.getAll({ limit: 5 }).catch(() => ({ members: [] })),
        eventsAPI.getUpcoming().catch(() => ({ events: [] })),
        requestsAPI.getPending().catch(() => ({ requests: [] })),
      ]);

      // Actualizar estadísticas
      if (statsData?.stats) {
        const s = statsData.stats;
        setStats([
          {
            title: 'Total Miembros',
            value: s.totalMembers.toLocaleString(),
            change: s.memberChange > 0 ? `+${s.memberChange}%` : `${s.memberChange}%`,
            trend: s.memberChange >= 0 ? 'up' : 'down',
            icon: Users,
            color: 'from-blue-500 to-blue-600',
          },
          {
            title: 'Eventos Este Mes',
            value: s.eventsThisMonth.toString(),
            change: `+${s.eventsThisMonth}`,
            trend: 'up',
            icon: Calendar,
            color: 'from-purple-500 to-purple-600',
          },
          {
            title: 'Ingresos Mensuales',
            value: `$${s.monthlyRevenue.toLocaleString()}`,
            change: '+18%',
            trend: 'up',
            icon: DollarSign,
            color: 'from-green-500 to-green-600',
          },
          {
            title: 'Solicitudes Pendientes',
            value: s.pendingRequests.toString(),
            change: s.pendingRequests > 0 ? `-${s.pendingRequests}` : '0',
            trend: 'down',
            icon: FileText,
            color: 'from-orange-500 to-orange-600',
          },
        ]);
      }

      // Actualizar miembros recientes
      if (membersData?.members) {
        setRecentMembers(membersData.members.map(m => ({
          id: m.id,
          name: m.name,
          company: m.company || 'Sin empresa',
          date: formatRelativeDate(m.created_at),
          status: m.status,
          initials: m.initials || m.name.split(' ').map(n => n[0]).join('').substring(0, 2),
        })));
      }

      // Actualizar eventos próximos
      if (eventsData?.events) {
        setUpcomingEvents(eventsData.events.slice(0, 3).map(e => ({
          id: e.id,
          title: e.title,
          date: formatEventDate(e.date),
          time: formatTime(e.time),
          attendees: e.registered || 0,
        })));
      }

      // Actualizar solicitudes pendientes
      if (requestsData?.requests) {
        setPendingRequests(requestsData.requests.slice(0, 4).map(r => ({
          id: r.id,
          type: r.service_name || r.service_category,
          user: r.user_name,
          date: formatRelativeDate(r.created_at),
          priority: r.priority,
        })));
      }

    } catch (err) {
      console.error('Error loading dashboard:', err);
      setError('Error al cargar los datos. Por favor, intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Helpers para formatear fechas
  const formatRelativeDate = (dateString) => {
    if (!dateString) return 'Fecha desconocida';
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffHours < 1) return 'Hace unos minutos';
    if (diffHours < 24) return `Hace ${diffHours} hora${diffHours > 1 ? 's' : ''}`;
    if (diffDays === 1) return 'Ayer';
    if (diffDays < 7) return `Hace ${diffDays} días`;
    return date.toLocaleDateString('es-ES');
  };

  const formatEventDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleDateString('es-ES', { month: 'short' });
    return `${day} ${month.charAt(0).toUpperCase() + month.slice(1)}`;
  };

  const formatTime = (timeString) => {
    if (!timeString) return '';
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  const handleApproveRequest = async (requestId) => {
    try {
      await requestsAPI.updateStatus(requestId, 'approved', 'medium');
      fetchDashboardData();
    } catch (err) {
      console.error('Error approving request:', err);
    }
  };

  const handleRejectRequest = async (requestId) => {
    try {
      await requestsAPI.updateStatus(requestId, 'cancelled', 'low');
      fetchDashboardData();
    } catch (err) {
      console.error('Error rejecting request:', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Dashboard</h1>
          <p className="text-gray-500">Bienvenido de vuelta, aquí está el resumen de hoy</p>
        </div>
      </div>

      <div>
          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-between">
              <p className="text-red-400">{error}</p>
              <button
                onClick={fetchDashboardData}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
              >
                <RefreshCw size={16} />
                Reintentar
              </button>
            </div>
          )}

          {/* Refresh Button */}
          <div className="flex justify-end mb-4">
            <button
              onClick={fetchDashboardData}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors disabled:opacity-50"
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
              {loading ? 'Cargando...' : 'Actualizar'}
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 group hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon size={24} className="text-white" />
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-medium ${
                    stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {stat.change}
                    {stat.trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                  </div>
                </div>
                <p className="text-gray-400 text-sm mb-1">{stat.title}</p>
                <p className="font-heading font-bold text-2xl text-white">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Members */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2 glass-card"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <h2 className="font-heading font-bold text-lg text-white">Miembros Recientes</h2>
                <button className="text-sm text-gold-500 hover:text-gold-400 transition-colors">
                  Ver todos
                </button>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentMembers.length === 0 && !loading && (
                    <p className="text-center text-gray-500 py-8">No hay miembros recientes</p>
                  )}
                  {recentMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                          <span className="font-bold text-sm text-white">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-white">{member.name}</p>
                          <p className="text-sm text-gray-400">{member.company}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-400">{member.date}</span>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          member.status === 'active' 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {member.status === 'active' ? 'Activo' : 'Pendiente'}
                        </span>
                        <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                          <MoreHorizontal size={16} className="text-gray-400" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Upcoming Events */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-card"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <h2 className="font-heading font-bold text-lg text-white">Próximos Eventos</h2>
                <button className="text-sm text-gold-500 hover:text-gold-400 transition-colors">
                  Ver todos
                </button>
              </div>
              <div className="p-6 space-y-4">
                {upcomingEvents.length === 0 && !loading && (
                  <p className="text-center text-gray-500 py-4">No hay eventos próximos</p>
                )}
                {upcomingEvents.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 flex flex-col items-center justify-center flex-shrink-0">
                      <span className="text-lg font-bold text-dark-950 leading-none">
                        {event.date.split(' ')[0]}
                      </span>
                      <span className="text-xs text-dark-950/70 uppercase">
                        {event.date.split(' ')[1]}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white truncate">{event.title}</p>
                      <p className="text-sm text-gray-400">{event.time}</p>
                      <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                        <Users size={12} />
                        <span>{event.attendees} asistentes</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Pending Requests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-6 glass-card"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h2 className="font-heading font-bold text-lg text-white">Solicitudes Pendientes</h2>
              <button className="text-sm text-gold-500 hover:text-gold-400 transition-colors">
                Ver todas
              </button>
            </div>
            <div className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-gray-400 border-b border-white/5">
                      <th className="pb-4 font-medium">Tipo</th>
                      <th className="pb-4 font-medium">Usuario</th>
                      <th className="pb-4 font-medium">Fecha</th>
                      <th className="pb-4 font-medium">Prioridad</th>
                      <th className="pb-4 font-medium">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {pendingRequests.length === 0 && !loading && (
                      <tr>
                        <td colSpan="5" className="py-8 text-center text-gray-500">
                          No hay solicitudes pendientes
                        </td>
                      </tr>
                    )}
                    {pendingRequests.map((request) => (
                      <tr key={request.id} className="text-sm">
                        <td className="py-4">
                          <span className="px-3 py-1 rounded-full bg-primary-500/20 text-primary-300 text-xs font-medium">
                            {request.type}
                          </span>
                        </td>
                        <td className="py-4 text-white">{request.user}</td>
                        <td className="py-4 text-gray-400">{request.date}</td>
                        <td className="py-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            request.priority === 'high' 
                              ? 'bg-red-500/20 text-red-400'
                              : request.priority === 'medium'
                              ? 'bg-yellow-500/20 text-yellow-400'
                              : 'bg-green-500/20 text-green-400'
                          }`}>
                            {request.priority === 'high' ? 'Alta' : request.priority === 'medium' ? 'Media' : 'Baja'}
                          </span>
                        </td>
                        <td className="py-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                              <Eye size={16} className="text-gray-400" />
                            </button>
                            <button 
                              onClick={() => handleApproveRequest(request.id)}
                              className="p-2 rounded-lg bg-green-500/20 hover:bg-green-500/30 transition-colors"
                              title="Aprobar"
                            >
                              <CheckCircle size={16} className="text-green-400" />
                            </button>
                            <button 
                              onClick={() => handleRejectRequest(request.id)}
                              className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 transition-colors"
                              title="Rechazar"
                            >
                              <XCircle size={16} className="text-red-400" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
      </div>
    </div>
  );
}
