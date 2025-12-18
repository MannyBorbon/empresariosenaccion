import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { adminAPI, eventsAPI } from '../../services/api';
import {
  Users,
  Calendar,
  TrendingUp,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  MoreHorizontal,
  Plus,
  Download,
  Filter,
  RefreshCw,
  Loader2,
} from 'lucide-react';

const quickActions = [
  { label: 'Nuevo Miembro', icon: Users, color: 'bg-blue-500', path: '/admin/miembros' },
  { label: 'Crear Evento', icon: Calendar, color: 'bg-purple-500', path: '/admin/eventos' },
  { label: 'Publicar Noticia', icon: TrendingUp, color: 'bg-green-500', path: '/admin/noticias' },
  { label: 'Generar Reporte', icon: Download, color: 'bg-orange-500', action: 'export' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total_members: 0,
    events_this_month: 0,
    pending_requests: 0,
    pending_members: 0
  });
  const [recentMembers, setRecentMembers] = useState([]);
  const [recentRequests, setRecentRequests] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleQuickAction = (action) => {
    if (action.path) {
      navigate(action.path);
    } else if (action.action === 'export') {
      handleExportReport();
    }
  };

  const handleExportReport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      stats,
      recentMembers: recentMembers.length,
      upcomingEvents: upcomingEvents.length,
    };
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `reporte-dashboard-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleViewMember = (memberId) => {
    navigate(`/admin/miembros?view=${memberId}`);
  };

  const handleApproveRequest = async (requestId) => {
    try {
      const token = localStorage.getItem('ea_token');
      await fetch(`${import.meta.env.VITE_API_URL || 'https://albormockups.com/api'}/admin/requests/${requestId}/approve`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      loadDashboardData();
    } catch (error) {
      console.error('Error approving request:', error);
    }
  };

  const handleRejectRequest = async (requestId) => {
    try {
      const token = localStorage.getItem('ea_token');
      await fetch(`${import.meta.env.VITE_API_URL || 'https://albormockups.com/api'}/admin/requests/${requestId}/reject`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      loadDashboardData();
    } catch (error) {
      console.error('Error rejecting request:', error);
    }
  };

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      const [statsData, membersData, requestsData, eventsData] = await Promise.all([
        adminAPI.getStats(),
        adminAPI.getRecentMembers(),
        adminAPI.getRecentRequests(),
        eventsAPI.getUpcoming()
      ]);

      if (statsData) setStats(statsData);
      if (Array.isArray(membersData)) setRecentMembers(membersData);
      else if (membersData?.members) setRecentMembers(membersData.members);
      if (Array.isArray(requestsData)) setRecentRequests(requestsData);
      else if (requestsData?.requests) setRecentRequests(requestsData.requests);
      if (Array.isArray(eventsData)) setUpcomingEvents(eventsData);
      else if (eventsData?.events) setUpcomingEvents(eventsData.events);
    } catch (error) {
      console.error("Error loading admin dashboard:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Miembros',
      value: stats.total_members,
      icon: Users,
      description: 'Activos en la plataforma',
      trend: 'up'
    },
    {
      title: 'Eventos Este Mes',
      value: stats.events_this_month,
      icon: Calendar,
      description: 'Eventos programados',
      trend: 'neutral'
    },
    {
      title: 'Solicitudes Pendientes',
      value: stats.pending_requests,
      icon: Clock,
      description: 'Toolbox requests',
      trend: stats.pending_requests > 0 ? 'down' : 'up'
    },
    {
      title: 'Miembros Pendientes',
      value: stats.pending_members,
      icon: Users, // Or another icon
      description: 'Esperando aprobación',
      trend: stats.pending_members > 0 ? 'down' : 'up'
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-12 h-12 text-[#1e3a5f] animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Dashboard</h1>
          <p className="text-gray-500">Bienvenido de vuelta. Aquí está el resumen de hoy.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={loadDashboardData}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <RefreshCw size={16} />
            Actualizar
          </button>
          <button 
            onClick={handleExportReport}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] rounded-lg hover:bg-[#152a45] transition-colors"
          >
            <Download size={16} />
            Exportar
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {(quickActions || []).map((action, index) => (
          <motion.button
            key={action.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => handleQuickAction(action)}
            className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-[#d4af37] hover:shadow-md transition-all group"
          >
            <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center`}>
              <action.icon size={20} className="text-white" />
            </div>
            <span className="font-medium text-gray-700 group-hover:text-[#1e3a5f]">{action.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {(statCards || []).map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-[#1e3a5f] rounded-xl flex items-center justify-center">
                <stat.icon size={24} className="text-[#d4af37]" />
              </div>
              {/* Optional trend indicator logic */}
            </div>
            <p className="text-gray-500 text-sm mb-1">{stat.title}</p>
            <p className="text-2xl font-bold text-[#1e3a5f]">{stat.value}</p>
            <p className="text-xs text-gray-400 mt-1">{stat.description}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Members */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white rounded-xl border border-gray-200"
        >
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="font-bold text-lg text-[#1e3a5f]">Miembros Recientes</h2>
            <button 
              onClick={() => navigate('/admin/miembros')}
              className="text-sm text-[#d4af37] hover:underline font-medium"
            >
              Ver todos →
            </button>
          </div>
          <div className="divide-y divide-gray-100">
            {recentMembers.length === 0 ? (
                <div className="p-6 text-center text-gray-500">No hay miembros recientes.</div>
            ) : (
                (recentMembers || []).map((member) => (
                <div
                    key={member.id}
                    className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                >
                    <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold overflow-hidden">
                        {member.avatar ? (
                            <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                        ) : (
                            member.name.charAt(0)
                        )}
                    </div>
                    <div>
                        <p className="font-medium text-gray-900">{member.name}</p>
                        <p className="text-sm text-gray-500">{member.company}</p>
                    </div>
                    </div>
                    <div className="flex items-center gap-4">
                    <span className="hidden sm:block text-sm text-gray-400">{new Date(member.created_at).toLocaleDateString()}</span>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        member.status === 'active' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                        {member.status === 'active' ? 'Activo' : 'Pendiente'}
                    </span>
                    <button 
                        onClick={() => handleViewMember(member.id)}
                        className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        title="Ver perfil"
                    >
                        <Eye size={16} className="text-gray-400" />
                    </button>
                    </div>
                </div>
                ))
            )}
          </div>
        </motion.div>

        {/* Upcoming Events */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl border border-gray-200"
        >
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="font-bold text-lg text-[#1e3a5f]">Próximos Eventos</h2>
            <button 
              onClick={() => navigate('/admin/eventos')}
              className="p-2 rounded-lg bg-[#1e3a5f] text-white hover:bg-[#152a45] transition-colors"
              title="Crear evento"
            >
              <Plus size={16} />
            </button>
          </div>
          <div className="p-4 space-y-4">
            {upcomingEvents.length === 0 ? (
                <div className="text-center text-gray-500 text-sm">No hay eventos próximos.</div>
            ) : (
                (upcomingEvents || []).map((event) => (
                <div
                    key={event.id}
                    className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                    <div className="w-14 h-14 rounded-xl bg-[#d4af37] flex flex-col items-center justify-center flex-shrink-0">
                    <span className="text-lg font-bold text-[#1e3a5f] leading-none">
                        {new Date(event.date).getDate()}
                    </span>
                    <span className="text-xs text-[#1e3a5f]/70 uppercase">
                        {new Date(event.date).toLocaleDateString('es-ES', { month: 'short' })}
                    </span>
                    </div>
                    <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 truncate">{event.title}</p>
                    <p className="text-sm text-gray-500">{event.time} • {event.location}</p>
                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                        <Users size={12} />
                        <span>{event.current_attendees || 0} asistentes</span>
                    </div>
                    </div>
                </div>
                ))
            )}
          </div>
        </motion.div>
      </div>

      {/* Recent Toolbox Requests */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-xl border border-gray-200"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="font-bold text-lg text-[#1e3a5f]">Solicitudes Toolbox Recientes</h2>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => navigate('/admin/toolbox/servicios')}
              className="text-sm text-[#d4af37] hover:underline font-medium"
            >
              Ver todas →
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="px-6 py-4 font-medium">Servicio</th>
                <th className="px-6 py-4 font-medium">Cliente</th>
                <th className="px-6 py-4 font-medium">Monto</th>
                <th className="px-6 py-4 font-medium">Fecha</th>
                <th className="px-6 py-4 font-medium">Estado</th>
                <th className="px-6 py-4 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentRequests.length === 0 ? (
                  <tr>
                      <td colSpan="6" className="px-6 py-8 text-center text-gray-500">No hay solicitudes recientes.</td>
                  </tr>
              ) : (
                  (recentRequests || []).map((request) => (
                    <tr key={request.id} className="text-sm hover:bg-gray-50">
                    <td className="px-6 py-4">
                        <div>
                        <p className="font-medium text-gray-900">{request.service_name}</p>
                        </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900">{request.user_name}</td>
                    <td className="px-6 py-4 font-semibold text-[#1e3a5f]">${request.total_amount}</td>
                    <td className="px-6 py-4 text-gray-500">{new Date(request.created_at).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        request.status === 'completed' 
                            ? 'bg-green-100 text-green-700'
                            : request.status === 'in_progress'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                        {request.status === 'completed' ? 'Completado' : request.status === 'in_progress' ? 'En Progreso' : 'Pendiente'}
                        </span>
                    </td>
                    <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                        <button 
                            onClick={() => navigate('/admin/toolbox/servicios')}
                            className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors" 
                            title="Ver"
                        >
                            <Eye size={16} className="text-gray-600" />
                        </button>
                        {request.status === 'pending' && (
                            <>
                                <button 
                                    onClick={() => handleApproveRequest(request.id)}
                                    className="p-2 rounded-lg bg-green-100 hover:bg-green-200 transition-colors" 
                                    title="Aprobar"
                                >
                                    <CheckCircle size={16} className="text-green-600" />
                                </button>
                                <button 
                                    onClick={() => handleRejectRequest(request.id)}
                                    className="p-2 rounded-lg bg-red-100 hover:bg-red-200 transition-colors" 
                                    title="Rechazar"
                                >
                                    <XCircle size={16} className="text-red-600" />
                                </button>
                            </>
                        )}
                        </div>
                    </td>
                    </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
