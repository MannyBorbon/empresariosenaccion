import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { membersAPI } from '../../services/api';
import {
  Search,
  Filter,
  UserPlus,
  CheckCircle,
  XCircle,
  Eye,
  MoreHorizontal,
  Mail,
  Phone,
  Building2,
  Calendar,
  Star,
  Award,
  TrendingUp,
  Users,
  Clock,
  ChevronDown,
  X,
  Loader2,
  RefreshCw,
} from 'lucide-react';

const getLevelColor = (level) => {
  switch (level) {
    case 'Platinum': return 'from-purple-400 to-purple-600';
    case 'Gold': return 'from-gold-400 to-gold-600';
    case 'Silver': return 'from-gray-300 to-gray-500';
    default: return 'from-primary-400 to-primary-600';
  }
};

export default function AdminMembers() {
  const [activeTab, setActiveTab] = useState('pending');
  const [selectedMember, setSelectedMember] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [pendingMembers, setPendingMembers] = useState([]);
  const [activeMembers, setActiveMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    thisMonth: 0,
    referrals: 0,
  });

  const fetchMembers = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const [pendingData, activeData] = await Promise.all([
        membersAPI.getPending(),
        membersAPI.getActive(),
      ]);

      if (pendingData?.members) {
        setPendingMembers(pendingData.members.map(m => ({
          id: m.id,
          name: m.name,
          email: m.email,
          phone: m.phone || '',
          company: m.company || '',
          industry: m.industry || '',
          appliedDate: m.created_at,
          referredBy: m.referred_by_name,
          bio: m.bio || '',
          linkedin: m.linkedin || '',
          website: m.website || '',
          initials: m.initials || m.name.split(' ').map(n => n[0]).join('').substring(0, 2),
        })));
      }

      if (activeData?.members) {
        setActiveMembers(activeData.members.map(m => ({
          id: m.id,
          name: m.name,
          email: m.email,
          company: m.company || '',
          industry: m.industry || '',
          memberSince: m.member_since || m.created_at?.split('-')[0],
          status: m.status,
          referrals: m.referrals || 0,
          eventsAttended: m.events_attended || 0,
          level: getLevelFromPlan(m.plan),
          points: calculatePoints(m),
          initials: m.initials || m.name.split(' ').map(n => n[0]).join('').substring(0, 2),
        })));
      }

      // Actualizar estadísticas
      setStats({
        total: (activeData?.total || 0) + (pendingData?.total || 0),
        pending: pendingData?.members?.length || 0,
        thisMonth: activeData?.members?.filter(m => {
          const created = new Date(m.created_at);
          const now = new Date();
          return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear();
        }).length || 0,
        referrals: activeData?.members?.reduce((sum, m) => sum + (m.referrals || 0), 0) || 0,
      });

    } catch (err) {
      console.error('Error loading members:', err);
      setError('Error al cargar los miembros');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const getLevelFromPlan = (plan) => {
    switch (plan) {
      case 'elite': return 'Platinum';
      case 'premium': return 'Gold';
      default: return 'Silver';
    }
  };

  const calculatePoints = (member) => {
    return ((member.referrals || 0) * 100) + ((member.events_attended || 0) * 50);
  };

  const handleApprove = async (memberId) => {
    setActionLoading(memberId);
    try {
      await membersAPI.approve(memberId);
      await fetchMembers();
      setSelectedMember(null);
    } catch (err) {
      console.error('Error approving member:', err);
      setError('Error al aprobar el miembro');
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (memberId) => {
    setActionLoading(memberId);
    try {
      await membersAPI.reject(memberId);
      await fetchMembers();
      setSelectedMember(null);
    } catch (err) {
      console.error('Error rejecting member:', err);
      setError('Error al rechazar el miembro');
    } finally {
      setActionLoading(null);
    }
  };

  // Filtrar miembros por búsqueda
  const filteredPendingMembers = pendingMembers.filter(m =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredActiveMembers = activeMembers.filter(m =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Gestión de Miembros</h1>
          <p className="text-gray-500">Aprueba nuevos miembros y gestiona la comunidad</p>
        </div>
      </div>

      <div>
          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-between">
              <p className="text-red-400">{error}</p>
              <button
                onClick={fetchMembers}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
              >
                <RefreshCw size={16} />
                Reintentar
              </button>
            </div>
          )}

          {/* Stats */}
          <div className="grid sm:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total Miembros', value: loading ? '...' : stats.total, icon: Users, color: 'from-blue-500 to-blue-600' },
              { label: 'Pendientes', value: loading ? '...' : stats.pending, icon: Clock, color: 'from-yellow-500 to-yellow-600' },
              { label: 'Este Mes', value: loading ? '...' : `+${stats.thisMonth}`, icon: TrendingUp, color: 'from-green-500 to-green-600' },
              { label: 'Referidos', value: loading ? '...' : stats.referrals, icon: UserPlus, color: 'from-purple-500 to-purple-600' },
            ].map((stat) => (
              <div key={stat.label} className="glass-card p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-gray-400">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-4 py-2 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'pending'
                  ? 'bg-gold-500 text-dark-950'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              Pendientes ({filteredPendingMembers.length})
            </button>
            <button
              onClick={() => setActiveTab('active')}
              className={`px-4 py-2 rounded-xl font-medium text-sm transition-all ${
                activeTab === 'active'
                  ? 'bg-gold-500 text-dark-950'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              Activos
            </button>
            <div className="flex-1" />
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Buscar miembro..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-sm text-white placeholder-gray-500 w-48"
              />
            </div>
          </div>

          {/* Pending Members */}
          {activeTab === 'pending' && (
            <div className="space-y-4">
              {loading && (
                <div className="flex items-center justify-center py-12">
                  <Loader2 size={32} className="animate-spin text-gold-500" />
                </div>
              )}
              {!loading && filteredPendingMembers.length === 0 && (
                <div className="text-center py-12">
                  <Users size={48} className="mx-auto text-gray-600 mb-4" />
                  <p className="text-gray-400">No hay miembros pendientes de aprobación</p>
                </div>
              )}
              {filteredPendingMembers.map((member) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card p-6"
                >
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center flex-shrink-0">
                      <span className="font-bold text-xl text-white">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-heading font-bold text-lg text-white">{member.name}</h3>
                          <p className="text-gold-500">{member.company}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <motion.button
                            onClick={() => handleApprove(member.id)}
                            disabled={actionLoading === member.id}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-colors disabled:opacity-50"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            {actionLoading === member.id ? <Loader2 size={18} className="animate-spin" /> : <CheckCircle size={18} />}
                            Aprobar
                          </motion.button>
                          <motion.button
                            onClick={() => handleReject(member.id)}
                            disabled={actionLoading === member.id}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors disabled:opacity-50"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            {actionLoading === member.id ? <Loader2 size={18} className="animate-spin" /> : <XCircle size={18} />}
                            Rechazar
                          </motion.button>
                          <button
                            onClick={() => setSelectedMember(member)}
                            className="p-2 rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors"
                          >
                            <Eye size={18} />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-3">
                        <span className="flex items-center gap-1">
                          <Building2 size={14} />
                          {member.industry}
                        </span>
                        <span className="flex items-center gap-1">
                          <Mail size={14} />
                          {member.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          Aplicó: {new Date(member.appliedDate).toLocaleDateString('es-ES')}
                        </span>
                      </div>
                      {member.referredBy && (
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 text-gold-500 text-sm">
                          <UserPlus size={14} />
                          Referido por: {member.referredBy}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Active Members */}
          {activeTab === 'active' && (
            <div className="glass-card overflow-hidden">
              {loading && (
                <div className="flex items-center justify-center py-12">
                  <Loader2 size={32} className="animate-spin text-gold-500" />
                </div>
              )}
              {!loading && filteredActiveMembers.length === 0 && (
                <div className="text-center py-12">
                  <Users size={48} className="mx-auto text-gray-600 mb-4" />
                  <p className="text-gray-400">No hay miembros activos</p>
                </div>
              )}
              {!loading && filteredActiveMembers.length > 0 && (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left p-4 font-medium text-gray-400">Miembro</th>
                    <th className="text-left p-4 font-medium text-gray-400">Empresa</th>
                    <th className="text-left p-4 font-medium text-gray-400">Nivel</th>
                    <th className="text-left p-4 font-medium text-gray-400">Referidos</th>
                    <th className="text-left p-4 font-medium text-gray-400">Eventos</th>
                    <th className="text-left p-4 font-medium text-gray-400">Puntos</th>
                    <th className="text-left p-4 font-medium text-gray-400">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredActiveMembers.map((member) => (
                    <tr key={member.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${getLevelColor(member.level)} flex items-center justify-center`}>
                            <span className="font-bold text-sm text-white">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-white">{member.name}</p>
                            <p className="text-xs text-gray-400">{member.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-gray-300">{member.company}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${getLevelColor(member.level)} text-white`}>
                          {member.level}
                        </span>
                      </td>
                      <td className="p-4 text-white font-medium">{member.referrals}</td>
                      <td className="p-4 text-white font-medium">{member.eventsAttended}</td>
                      <td className="p-4">
                        <span className="text-gold-500 font-bold">{member.points.toLocaleString()}</span>
                      </td>
                      <td className="p-4">
                        <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                          <MoreHorizontal size={18} className="text-gray-400" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              )}
            </div>
          )}
      </div>

      {/* Member Detail Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="glass-card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h2 className="font-heading font-bold text-xl text-white">Solicitud de Membresía</h2>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <X size={20} className="text-gray-400" />
                </button>
              </div>
              <div className="p-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                    <span className="font-bold text-2xl text-white">
                      {selectedMember.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-2xl text-white">{selectedMember.name}</h3>
                    <p className="text-gold-500 text-lg">{selectedMember.company}</p>
                    <p className="text-gray-400">{selectedMember.industry}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-400 mb-1">Email</p>
                    <p className="text-white">{selectedMember.email}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-400 mb-1">Teléfono</p>
                    <p className="text-white">{selectedMember.phone}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-400 mb-1">Website</p>
                    <p className="text-white">{selectedMember.website}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-400 mb-1">LinkedIn</p>
                    <p className="text-white">{selectedMember.linkedin}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 mb-6">
                  <p className="text-sm text-gray-400 mb-2">Biografía</p>
                  <p className="text-white">{selectedMember.bio}</p>
                </div>

                {selectedMember.referredBy && (
                  <div className="p-4 rounded-xl bg-gold-500/10 border border-gold-500/20 mb-6">
                    <div className="flex items-center gap-2 text-gold-500">
                      <UserPlus size={18} />
                      <span className="font-medium">Referido por: {selectedMember.referredBy}</span>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <motion.button
                    onClick={() => handleApprove(selectedMember.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-green-500 text-white font-medium hover:bg-green-600 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <CheckCircle size={20} />
                    Aprobar Membresía
                  </motion.button>
                  <motion.button
                    onClick={() => handleReject(selectedMember.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-red-500/20 text-red-400 font-medium hover:bg-red-500/30 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <XCircle size={20} />
                    Rechazar
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
