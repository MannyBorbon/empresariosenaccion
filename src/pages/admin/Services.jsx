import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  DollarSign,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  Download,
  Star,
  Loader2,
  X,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

export default function Services() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [activeTab, setActiveTab] = useState('services');
  const [tools, setTools] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [providers, setProviders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({ tools: 0, providers: 0, contacts: 0, revenue: 0 });
  const [showModal, setShowModal] = useState(false);
  const [selectedTool, setSelectedTool] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('ea_token');
      const headers = { 'Authorization': `Bearer ${token}` };

      // Load tools
      const toolsRes = await fetch(`${API_BASE}/admin-toolbox.php`, { headers });
      const toolsData = await toolsRes.json();
      if (toolsData.success) {
        setTools(toolsData.tools || []);
      }

      // Load categories
      const catsRes = await fetch(`${API_BASE}/admin-toolbox.php?action=categories`, { headers });
      const catsData = await catsRes.json();
      if (catsData.success) {
        setCategories(catsData.categories || []);
      }

      // Load contacts
      const contactsRes = await fetch(`${API_BASE}/admin-toolbox.php?action=contacts`, { headers });
      const contactsData = await contactsRes.json();
      if (contactsData.success) {
        setContacts(contactsData.contacts || []);
      }

      // Load providers
      const providersRes = await fetch(`${API_BASE}/providers.php`, { headers });
      const providersData = await providersRes.json();
      if (providersData.success) {
        setProviders(providersData.providers || []);
      }

      // Calculate stats
      setStats({
        tools: toolsData.tools?.length || 0,
        providers: providersData.providers?.length || 0,
        contacts: contactsData.contacts?.filter(c => c.status === 'pending')?.length || 0,
        revenue: 0
      });

    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewTool = (tool) => {
    setSelectedTool(tool);
    setShowModal(true);
  };

  const handleDeleteTool = async (toolId) => {
    if (!confirm('¿Estas seguro de eliminar este servicio?')) return;
    
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/admin-toolbox.php?id=${toolId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setTools(prev => prev.filter(t => t.id !== toolId));
      }
    } catch (error) {
      console.error('Error deleting tool:', error);
    }
  };

  const handleToggleStatus = async (toolId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/admin-toolbox.php?id=${toolId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await response.json();
      if (data.success) {
        setTools(prev => prev.map(t => t.id === toolId ? { ...t, status: newStatus } : t));
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(amount || 0);
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Nombre,Proveedor,Categoria,Precio,Estado\n"
      + tools.map(t => `${t.name},${t.provider_name || 'Sin asignar'},${t.category_name || 'General'},${t.price},${t.status}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "servicios-toolbox.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleNewService = () => {
    alert('Funcionalidad de crear nuevo servicio pr\u00f3ximamente disponible. Los proveedores pueden registrar sus servicios desde su panel.');
  };

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || tool.category_name === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const statCards = [
    { label: 'Servicios Activos', value: stats.tools, icon: Briefcase, color: 'bg-blue-500' },
    { label: 'Proveedores', value: stats.providers, icon: Users, color: 'bg-purple-500' },
    { label: 'Solicitudes Pendientes', value: stats.contacts, icon: Clock, color: 'bg-yellow-500' },
    { label: 'Ingresos del Mes', value: formatCurrency(stats.revenue), icon: DollarSign, color: 'bg-green-500' },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-[#1e3a5f] animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Servicios Toolbox</h1>
          <p className="text-gray-500">Gestiona los servicios y solicitudes del Toolbox</p>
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
            onClick={handleNewService}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] rounded-lg hover:bg-[#152a45] transition-colors"
          >
            <Plus size={16} />
            Nuevo Servicio
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-4 border border-gray-200 flex items-center gap-4"
          >
            <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
              <stat.icon size={24} className="text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#1e3a5f]">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="flex border-b border-gray-200">
          {[
            { id: 'services', label: 'Servicios' },
            { id: 'requests', label: 'Solicitudes' },
            { id: 'providers', label: 'Proveedores' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 text-sm font-medium transition-colors relative ${
                activeTab === tab.id
                  ? 'text-[#1e3a5f]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4af37]"
                />
              )}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] bg-white"
            >
              <option value="Todos">Todos</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'services' && (
          <div className="overflow-x-auto">
            {filteredTools.length === 0 ? (
              <div className="p-8 text-center">
                <Briefcase size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No hay servicios</h3>
                <p className="text-gray-500 text-sm">Los servicios apareceran cuando los proveedores los registren</p>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                    <th className="px-6 py-4 font-medium">Servicio</th>
                    <th className="px-6 py-4 font-medium">Proveedor</th>
                    <th className="px-6 py-4 font-medium">Categoria</th>
                    <th className="px-6 py-4 font-medium">Precio</th>
                    <th className="px-6 py-4 font-medium">Estado</th>
                    <th className="px-6 py-4 font-medium">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredTools.map((tool) => (
                    <tr key={tool.id} className="text-sm hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900">{tool.name}</td>
                      <td className="px-6 py-4 text-gray-500">{tool.provider_name || 'Sin asignar'}</td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                          {tool.category_name || 'General'}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold text-[#1e3a5f]">{formatCurrency(tool.price)}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          tool.status === 'active' ? 'bg-green-100 text-green-700' : 
                          tool.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {tool.status === 'active' ? 'Activo' : tool.status === 'pending' ? 'Pendiente' : 'Inactivo'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => handleViewTool(tool)}
                            className="p-2 rounded-lg hover:bg-gray-100" 
                            title="Ver"
                          >
                            <Eye size={16} className="text-gray-500" />
                          </button>
                          <button 
                            onClick={() => handleToggleStatus(tool.id, tool.status)}
                            className="p-2 rounded-lg hover:bg-gray-100" 
                            title={tool.status === 'active' ? 'Desactivar' : 'Activar'}
                          >
                            {tool.status === 'active' ? (
                              <XCircle size={16} className="text-yellow-500" />
                            ) : (
                              <CheckCircle size={16} className="text-green-500" />
                            )}
                          </button>
                          <button 
                            onClick={() => handleDeleteTool(tool.id)}
                            className="p-2 rounded-lg hover:bg-red-100" 
                            title="Eliminar"
                          >
                            <Trash2 size={16} className="text-red-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="overflow-x-auto">
            {contacts.length === 0 ? (
              <div className="p-8 text-center">
                <Clock size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No hay solicitudes</h3>
                <p className="text-gray-500 text-sm">Las solicitudes apareceran cuando los miembros contacten proveedores</p>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                    <th className="px-6 py-4 font-medium">Servicio</th>
                    <th className="px-6 py-4 font-medium">Cliente</th>
                    <th className="px-6 py-4 font-medium">Proveedor</th>
                    <th className="px-6 py-4 font-medium">Tipo</th>
                    <th className="px-6 py-4 font-medium">Fecha</th>
                    <th className="px-6 py-4 font-medium">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {contacts.map((contact) => (
                    <tr key={contact.id} className="text-sm hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900">{contact.tool_name || 'Servicio'}</td>
                      <td className="px-6 py-4 text-gray-500">{contact.client_name || 'Cliente'}</td>
                      <td className="px-6 py-4 text-gray-500">{contact.provider_name || 'Proveedor'}</td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                          {contact.contact_type || 'WhatsApp'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500">
                        {contact.created_at ? new Date(contact.created_at).toLocaleDateString('es-ES') : '-'}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          contact.status === 'completed' ? 'bg-green-100 text-green-700' :
                          contact.status === 'contacted' ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {contact.status === 'completed' ? 'Completado' : 
                           contact.status === 'contacted' ? 'Contactado' : 'Pendiente'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'providers' && (
          <div className="p-6">
            {providers.length === 0 ? (
              <div className="text-center py-8">
                <Users size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No hay proveedores</h3>
                <p className="text-gray-500 text-sm">Los proveedores apareceran cuando registren servicios</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {providers.map((provider, index) => (
                  <motion.div
                    key={provider.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      {provider.avatar ? (
                        <img src={provider.avatar} alt={provider.name} className="w-12 h-12 rounded-full object-cover" />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                          {provider.name?.charAt(0) || 'P'}
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-gray-900">{provider.name}</p>
                        <p className="text-sm text-gray-500">{provider.company || 'Proveedor'}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">{provider.tools_count || 0} servicios</span>
                      <span className="text-gray-500">{provider.contacts_count || 0} contactos</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* View Tool Modal */}
      {showModal && selectedTool && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-auto"
          >
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Detalles del Servicio</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="text-sm text-gray-500">Nombre</label>
                <p className="font-medium text-gray-900">{selectedTool.name}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Proveedor</label>
                <p className="font-medium text-gray-900">{selectedTool.provider_name || 'Sin asignar'}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Categoria</label>
                <p className="font-medium text-gray-900">{selectedTool.category_name || 'General'}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Precio</label>
                <p className="font-medium text-gray-900">{formatCurrency(selectedTool.price)}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Descripcion</label>
                <p className="text-gray-700">{selectedTool.description || 'Sin descripcion'}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Estado</label>
                <p className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${
                  selectedTool.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                }`}>
                  {selectedTool.status === 'active' ? 'Activo' : 'Inactivo'}
                </p>
              </div>
            </div>
            <div className="p-4 border-t border-gray-200 flex justify-end">
              <button 
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45]"
              >
                Cerrar
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
