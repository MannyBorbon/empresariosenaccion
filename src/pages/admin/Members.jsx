import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  Plus,
  Download,
  Mail,
  Phone,
  Eye,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Users,
  UserCheck,
  UserX,
  Clock,
  Loader2,
  CheckCircle,
  XCircle,
  Briefcase,
} from 'lucide-react';
import { membersAPI } from '../../services/api';

const defaultStats = [
  { label: 'Total Miembros', key: 'total', icon: Users, color: 'bg-blue-500' },
  { label: 'Activos', key: 'active', icon: UserCheck, color: 'bg-green-500' },
  { label: 'Pendientes', key: 'pending', icon: Clock, color: 'bg-yellow-500' },
  { label: 'Inactivos', key: 'inactive', icon: UserX, color: 'bg-red-500' },
];

export default function Members() {
  const [members, setMembers] = useState([]);
  const [stats, setStats] = useState({ total: 0, active: 0, pending: 0, inactive: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [actionLoading, setActionLoading] = useState(null);

  const handleToggleToolboxProvider = async (memberId, currentStatus) => {
    try {
      setActionLoading(memberId);
      const action = currentStatus ? 'remove_toolbox_provider' : 'set_toolbox_provider';
      await membersAPI.updateStatus(memberId, action);
      // Update local state
      setMembers(prev => prev.map(m => 
        m.id === memberId ? { ...m, is_toolbox_provider: !currentStatus } : m
      ));
    } catch (error) {
      console.error('Error toggling toolbox provider:', error);
    } finally {
      setActionLoading(null);
    }
  };

  useEffect(() => {
    loadData();
  }, [statusFilter, currentPage]);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const params = { page: currentPage, limit: 10 };
      if (statusFilter !== 'all') params.status = statusFilter;
      if (searchTerm) params.search = searchTerm;

      const [membersRes, statsRes] = await Promise.all([
        membersAPI.getAll(params),
        membersAPI.getStats()
      ]);

      setMembers(membersRes.members || []);
      setTotalPages(membersRes.totalPages || 1);
      setStats(statsRes || { total: 0, active: 0, pending: 0, inactive: 0 });
    } catch (error) {
      console.error('Error loading members:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    loadData();
  };

  const handleStatusChange = async (memberId, newStatus) => {
    try {
      setActionLoading(memberId);
      await membersAPI.updateStatus(memberId, newStatus);
      loadData();
    } catch (error) {
      console.error('Error updating status:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const filteredMembers = members.filter(member => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (member.name?.toLowerCase().includes(term) ||
            member.company?.toLowerCase().includes(term) ||
            member.email?.toLowerCase().includes(term));
  });

  const toggleSelectMember = (id) => {
    setSelectedMembers(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedMembers.length === filteredMembers.length) {
      setSelectedMembers([]);
    } else {
      setSelectedMembers(filteredMembers.map(m => m.id));
    }
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Nombre,Email,Empresa,Telefono,Plan,Estado,Referidos,Fecha\n"
      + members.map(m => `${m.name},${m.email},${m.company || ''},${m.phone || ''},${m.plan || 'Basico'},${m.status},${m.referrals || 0},${m.created_at}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "miembros.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleNewMember = () => {
    alert('Funcionalidad de crear nuevo miembro pr\u00f3ximamente. Los miembros se registran a trav\u00e9s del formulario de registro.');
  };

  const handleViewProfile = (memberId) => {
    window.open(`/perfil/${memberId}`, '_blank');
  };

  const handleEditMember = (member) => {
    alert(`Editar miembro: ${member.name}\nFuncionalidad pr\u00f3ximamente disponible.`);
  };

  const handleBulkAction = async (action) => {
    if (selectedMembers.length === 0) return;
    
    const confirmMsg = action === 'delete' 
      ? `\u00bfEliminar ${selectedMembers.length} miembros?`
      : `\u00bfCambiar estado de ${selectedMembers.length} miembros a ${action}?`;
    
    if (!confirm(confirmMsg)) return;
    
    try {
      for (const memberId of selectedMembers) {
        if (action === 'delete') {
          // API call to delete
        } else {
          await membersAPI.updateStatus(memberId, action);
        }
      }
      setSelectedMembers([]);
      loadData();
    } catch (error) {
      console.error('Error in bulk action:', error);
    }
  };

  const getInitials = (name) => {
    if (!name) return '??';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Miembros</h1>
          <p className="text-gray-500">Gestiona todos los miembros de la comunidad</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download size={16} />
            Exportar
          </button>
          <button 
            onClick={handleNewMember}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] rounded-lg hover:bg-[#152a45] transition-colors"
          >
            <Plus size={16} />
            Nuevo Miembro
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {defaultStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-4 border border-gray-200"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon size={20} className="text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#1e3a5f]">{stats[stat.key] || 0}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nombre, empresa o email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20 focus:border-[#1e3a5f]"
            />
          </form>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
            >
              <option value="all">Todos los estados</option>
              <option value="active">Activos</option>
              <option value="pending">Pendientes</option>
              <option value="inactive">Inactivos</option>
            </select>

            <button className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-600 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">
              <Filter size={16} />
              Más filtros
            </button>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedMembers.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200 flex items-center gap-4">
            <span className="text-sm text-gray-600">{selectedMembers.length} seleccionados</span>
            <button onClick={() => handleBulkAction('active')} className="text-sm text-green-600 hover:underline">Activar</button>
            <button onClick={() => handleBulkAction('inactive')} className="text-sm text-yellow-600 hover:underline">Suspender</button>
            <button onClick={() => handleBulkAction('delete')} className="text-sm text-red-600 hover:underline">Eliminar</button>
          </div>
        )}
      </div>

      {/* Members Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl border border-gray-200 overflow-hidden"
      >
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 size={32} className="text-[#1e3a5f] animate-spin" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedMembers.length === filteredMembers.length && filteredMembers.length > 0}
                      onChange={toggleSelectAll}
                      className="w-4 h-4 rounded border-gray-300 text-[#1e3a5f] focus:ring-[#1e3a5f]"
                    />
                  </th>
                  <th className="px-6 py-4 font-medium">Miembro</th>
                  <th className="px-6 py-4 font-medium">Empresa</th>
                  <th className="px-6 py-4 font-medium">Contacto</th>
                  <th className="px-6 py-4 font-medium">Plan</th>
                  <th className="px-6 py-4 font-medium">Referidos</th>
                  <th className="px-6 py-4 font-medium">Estado</th>
                  <th className="px-6 py-4 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredMembers.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="px-6 py-12 text-center text-gray-500">
                      No se encontraron miembros
                    </td>
                  </tr>
                ) : (
                  filteredMembers.map((member) => (
                    <tr key={member.id} className="text-sm hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <input
                          type="checkbox"
                          checked={selectedMembers.includes(member.id)}
                          onChange={() => toggleSelectMember(member.id)}
                          className="w-4 h-4 rounded border-gray-300 text-[#1e3a5f] focus:ring-[#1e3a5f]"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {member.avatar ? (
                            <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full object-cover" />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-[#1e3a5f] flex items-center justify-center flex-shrink-0">
                              <span className="font-semibold text-sm text-white">{getInitials(member.name)}</span>
                            </div>
                          )}
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-gray-900">{member.name}</p>
                              {member.is_toolbox_provider && (
                                <span className="px-1.5 py-0.5 bg-[#d4af37]/20 text-[#b8960c] text-[10px] font-semibold rounded flex items-center gap-0.5">
                                  <Briefcase size={10} />
                                  Proveedor
                                </span>
                              )}
                            </div>
                            <p className="text-gray-500 text-xs">Desde {formatDate(member.created_at)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-gray-900">{member.company || 'N/A'}</p>
                          <p className="text-gray-500 text-xs">{member.industry || ''}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-gray-600">
                            <Mail size={14} />
                            <span className="text-xs">{member.email}</span>
                          </div>
                          {member.phone && (
                            <div className="flex items-center gap-2 text-gray-600">
                              <Phone size={14} />
                              <span className="text-xs">{member.phone}</span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          member.plan === 'Premium' 
                            ? 'bg-[#d4af37]/20 text-[#b8960c]' 
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {member.plan || 'Básico'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-[#1e3a5f]">{member.referrals || 0}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          member.status === 'active' 
                            ? 'bg-green-100 text-green-700'
                            : member.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {member.status === 'active' ? 'Activo' : member.status === 'pending' ? 'Pendiente' : 'Inactivo'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          {actionLoading === member.id ? (
                            <Loader2 size={16} className="animate-spin text-gray-400" />
                          ) : (
                            <>
                              {member.status !== 'active' && (
                                <button 
                                  onClick={() => handleStatusChange(member.id, 'active')}
                                  className="p-2 rounded-lg hover:bg-green-50 transition-colors" 
                                  title="Activar"
                                >
                                  <CheckCircle size={16} className="text-green-500" />
                                </button>
                              )}
                              {member.status !== 'inactive' && (
                                <button 
                                  onClick={() => handleStatusChange(member.id, 'inactive')}
                                  className="p-2 rounded-lg hover:bg-red-50 transition-colors" 
                                  title="Desactivar"
                                >
                                  <XCircle size={16} className="text-red-500" />
                                </button>
                              )}
                              <button 
                                onClick={() => handleToggleToolboxProvider(member.id, member.is_toolbox_provider)}
                                className={`p-2 rounded-lg transition-colors ${member.is_toolbox_provider ? 'bg-[#d4af37]/20 hover:bg-[#d4af37]/30' : 'hover:bg-gray-100'}`}
                                title={member.is_toolbox_provider ? 'Quitar de Caja de Herramientas' : 'Agregar a Caja de Herramientas'}
                              >
                                <Briefcase size={16} className={member.is_toolbox_provider ? 'text-[#d4af37]' : 'text-gray-400'} />
                              </button>
                              <button 
                                onClick={() => handleViewProfile(member.id)}
                                className="p-2 rounded-lg hover:bg-gray-100 transition-colors" 
                                title="Ver perfil"
                              >
                                <Eye size={16} className="text-gray-500" />
                              </button>
                              <button 
                                onClick={() => handleEditMember(member)}
                                className="p-2 rounded-lg hover:bg-gray-100 transition-colors" 
                                title="Editar"
                              >
                                <Edit size={16} className="text-gray-500" />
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
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Página {currentPage} de {totalPages} ({stats.total || 0} miembros total)
          </p>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(page => (
              <button 
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 rounded-lg text-sm ${
                  currentPage === page 
                    ? 'bg-[#1e3a5f] text-white' 
                    : 'hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            ))}
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
