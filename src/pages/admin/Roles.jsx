import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Search,
  Plus,
  Edit,
  Trash2,
  Users,
  Check,
  X,
  ChevronDown,
  ChevronRight,
  Lock,
  Unlock,
  Eye,
  Loader2,
  Save,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

export default function Roles() {
  const [expandedRole, setExpandedRole] = useState('admin');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [roles, setRoles] = useState([]);
  const [stats, setStats] = useState([]);
  const [roleForm, setRoleForm] = useState({
    name: '',
    description: '',
    color: 'bg-blue-500',
    permissions: {
      dashboard: { view: false, edit: false, delete: false },
      members: { view: false, edit: false, delete: false },
      events: { view: false, edit: false, delete: false },
      toolbox: { view: false, edit: false, delete: false },
      payments: { view: false, edit: false, delete: false },
      settings: { view: false, edit: false, delete: false },
    }
  });

  useEffect(() => {
    loadRoles();
  }, []);

  const loadRoles = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/admin/roles.php`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      
      if (data.success) {
        setRoles(data.roles || []);
        const s = data.stats || {};
        setStats([
          { label: 'Total Roles', value: s.totalRoles || 0, icon: Shield, color: 'bg-purple-500' },
          { label: 'Administradores', value: s.admins || 0, icon: Lock, color: 'bg-red-500' },
          { label: 'Moderadores', value: s.moderators || 0, icon: Users, color: 'bg-blue-500' },
          { label: 'Miembros Totales', value: s.totalMembers || 0, icon: Users, color: 'bg-green-500' },
        ]);
      }
    } catch (error) {
      console.error('Error loading roles:', error);
      setStats([
        { label: 'Total Roles', value: 0, icon: Shield, color: 'bg-purple-500' },
        { label: 'Administradores', value: 0, icon: Lock, color: 'bg-red-500' },
        { label: 'Moderadores', value: 0, icon: Users, color: 'bg-blue-500' },
        { label: 'Miembros Totales', value: 0, icon: Users, color: 'bg-green-500' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateRole = () => {
    setEditingRole(null);
    setRoleForm({
      name: '',
      description: '',
      color: 'bg-blue-500',
      permissions: {
        dashboard: { view: false, edit: false, delete: false },
        members: { view: false, edit: false, delete: false },
        events: { view: false, edit: false, delete: false },
        toolbox: { view: false, edit: false, delete: false },
        payments: { view: false, edit: false, delete: false },
        settings: { view: false, edit: false, delete: false },
      }
    });
    setShowModal(true);
  };

  const handleEditRole = (role) => {
    setEditingRole(role);
    setRoleForm({
      name: role.name || '',
      description: role.description || '',
      color: role.color || 'bg-blue-500',
      permissions: role.permissions || {
        dashboard: { view: false, edit: false, delete: false },
        members: { view: false, edit: false, delete: false },
        events: { view: false, edit: false, delete: false },
        toolbox: { view: false, edit: false, delete: false },
        payments: { view: false, edit: false, delete: false },
        settings: { view: false, edit: false, delete: false },
      }
    });
    setShowModal(true);
  };

  const handleSaveRole = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      const token = localStorage.getItem('ea_token');
      const method = editingRole ? 'PUT' : 'POST';
      const body = editingRole 
        ? { ...roleForm, id: editingRole.id }
        : roleForm;
      
      const response = await fetch(`${API_BASE}/admin/roles.php`, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(body)
      });
      const data = await response.json();
      
      if (data.success) {
        setShowModal(false);
        loadRoles();
      } else {
        alert(data.error || 'Error al guardar rol');
      }
    } catch (error) {
      console.error('Error saving role:', error);
      alert('Error al guardar rol');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteRole = async (roleId) => {
    if (!confirm('¿Estás seguro de eliminar este rol?')) return;
    
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/admin/roles.php?id=${roleId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      
      if (data.success) {
        loadRoles();
      } else {
        alert(data.error || 'Error al eliminar rol');
      }
    } catch (error) {
      console.error('Error deleting role:', error);
    }
  };

  const permissionLabels = {
    dashboard: 'Dashboard',
    members: 'Miembros',
    events: 'Eventos',
    toolbox: 'Toolbox',
    payments: 'Pagos',
    settings: 'Configuración',
  };

  const filteredRoles = roles.filter(role => 
    role.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    role.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Roles & Permisos</h1>
          <p className="text-gray-500">Gestiona los roles y permisos de los usuarios</p>
        </div>
        <button 
          onClick={handleCreateRole}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] rounded-lg hover:bg-[#152a45] transition-colors"
        >
          <Plus size={16} />
          Nuevo Rol
        </button>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {(stats || []).map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-4 border border-gray-200 flex items-center gap-4"
          >
            <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
              <stat.icon size={20} className="text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#1e3a5f]">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Roles List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl border border-gray-200"
      >
        <div className="p-4 border-b border-gray-100">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar rol..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
            />
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 size={32} className="text-[#1e3a5f] animate-spin" />
            </div>
          ) : filteredRoles.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Shield size={48} className="mx-auto mb-4 text-gray-300" />
              <p>No hay roles disponibles</p>
            </div>
          ) : filteredRoles.map((role) => (
            <div key={role.id}>
              <div
                className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => setExpandedRole(expandedRole === role.id ? null : role.id)}
              >
                <div className="flex items-center gap-4">
                  <button className="w-6 h-6 flex items-center justify-center">
                    {expandedRole === role.id ? (
                      <ChevronDown size={16} className="text-gray-400" />
                    ) : (
                      <ChevronRight size={16} className="text-gray-400" />
                    )}
                  </button>
                  <div className={`w-10 h-10 ${role.color} rounded-lg flex items-center justify-center`}>
                    <Shield size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{role.name}</h3>
                    <p className="text-sm text-gray-500">{role.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600">
                    {role.user_count || 0} usuarios
                  </span>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleEditRole(role); }}
                      className="p-2 rounded-lg hover:bg-gray-100" 
                      title="Editar"
                    >
                      <Edit size={16} className="text-gray-500" />
                    </button>
                    {role.id !== 'admin' && (
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleDeleteRole(role.id); }}
                        className="p-2 rounded-lg hover:bg-red-100" 
                        title="Eliminar"
                      >
                        <Trash2 size={16} className="text-red-500" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Expanded Permissions */}
              {expandedRole === role.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-4 pb-4"
                >
                  <div className="ml-10 p-4 bg-gray-50 rounded-xl">
                    <h4 className="font-medium text-gray-700 mb-4">Permisos del Rol</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="text-left text-sm text-gray-500">
                            <th className="pb-3 font-medium">Módulo</th>
                            <th className="pb-3 font-medium text-center">Ver</th>
                            <th className="pb-3 font-medium text-center">Editar</th>
                            <th className="pb-3 font-medium text-center">Eliminar</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {Object.entries(role.permissions || {}).map(([key, perms]) => (
                            <tr key={key} className="text-sm">
                              <td className="py-3 font-medium text-gray-700">{permissionLabels[key]}</td>
                              <td className="py-3 text-center">
                                {perms.view ? (
                                  <Check size={18} className="mx-auto text-green-500" />
                                ) : (
                                  <X size={18} className="mx-auto text-red-400" />
                                )}
                              </td>
                              <td className="py-3 text-center">
                                {perms.edit ? (
                                  <Check size={18} className="mx-auto text-green-500" />
                                ) : (
                                  <X size={18} className="mx-auto text-red-400" />
                                )}
                              </td>
                              <td className="py-3 text-center">
                                {perms.delete ? (
                                  <Check size={18} className="mx-auto text-green-500" />
                                ) : (
                                  <X size={18} className="mx-auto text-red-400" />
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Modal Nuevo/Editar Rol */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h2 className="font-bold text-xl text-[#1e3a5f]">
                  {editingRole ? 'Editar Rol' : 'Nuevo Rol'}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X size={20} className="text-gray-400" />
                </button>
              </div>

              <form onSubmit={handleSaveRole} className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre del Rol
                  </label>
                  <input
                    type="text"
                    value={roleForm.name}
                    onChange={(e) => setRoleForm({ ...roleForm, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                    placeholder="Ej: Moderador"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descripción
                  </label>
                  <textarea
                    value={roleForm.description}
                    onChange={(e) => setRoleForm({ ...roleForm, description: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent resize-none"
                    placeholder="Descripción del rol"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Color
                  </label>
                  <select
                    value={roleForm.color}
                    onChange={(e) => setRoleForm({ ...roleForm, color: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                  >
                    <option value="bg-red-500">Rojo</option>
                    <option value="bg-blue-500">Azul</option>
                    <option value="bg-green-500">Verde</option>
                    <option value="bg-yellow-500">Amarillo</option>
                    <option value="bg-purple-500">Púrpura</option>
                    <option value="bg-orange-500">Naranja</option>
                    <option value="bg-gray-500">Gris</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Permisos
                  </label>
                  <div className="space-y-3">
                    {Object.keys(permissionLabels).map((key) => (
                      <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-700">{permissionLabels[key]}</span>
                        <div className="flex items-center gap-4">
                          <label className="flex items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              checked={roleForm.permissions[key]?.view || false}
                              onChange={(e) => setRoleForm({
                                ...roleForm,
                                permissions: {
                                  ...roleForm.permissions,
                                  [key]: { ...roleForm.permissions[key], view: e.target.checked }
                                }
                              })}
                              className="w-4 h-4 rounded border-gray-300 text-[#d4af37] focus:ring-[#d4af37]"
                            />
                            Ver
                          </label>
                          <label className="flex items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              checked={roleForm.permissions[key]?.edit || false}
                              onChange={(e) => setRoleForm({
                                ...roleForm,
                                permissions: {
                                  ...roleForm.permissions,
                                  [key]: { ...roleForm.permissions[key], edit: e.target.checked }
                                }
                              })}
                              className="w-4 h-4 rounded border-gray-300 text-[#d4af37] focus:ring-[#d4af37]"
                            />
                            Editar
                          </label>
                          <label className="flex items-center gap-2 text-sm">
                            <input
                              type="checkbox"
                              checked={roleForm.permissions[key]?.delete || false}
                              onChange={(e) => setRoleForm({
                                ...roleForm,
                                permissions: {
                                  ...roleForm.permissions,
                                  [key]: { ...roleForm.permissions[key], delete: e.target.checked }
                                }
                              })}
                              className="w-4 h-4 rounded border-gray-300 text-[#d4af37] focus:ring-[#d4af37]"
                            />
                            Eliminar
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-6 py-3 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex-1 px-6 py-3 rounded-xl bg-[#1e3a5f] text-white font-medium hover:bg-[#152a45] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSaving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                    {isSaving ? 'Guardando...' : editingRole ? 'Guardar Cambios' : 'Crear Rol'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
