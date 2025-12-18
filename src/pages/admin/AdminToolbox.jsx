import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  MoreVertical,
  Image,
  X,
  Save,
  Loader2,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  DollarSign,
  Star,
  Users,
  TrendingUp,
  Camera,
  Upload,
  ChevronDown,
  Check,
  Award,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

const categoryIcons = {
  'fotografia-video': '📸',
  'diseno-grafico': '🎨',
  'marketing-digital': '📱',
  'desarrollo-web': '💻',
  'consultoria': '💼',
  'contabilidad': '📊',
  'legal': '⚖️',
  'capacitacion': '🎓',
  'imprenta': '🖨️',
  'otros': '🔧',
};

export default function AdminToolbox() {
  const [tools, setTools] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingTool, setEditingTool] = useState(null);
  const [activeTab, setActiveTab] = useState('tools');
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    loadData();
  }, [selectedCategory]);

  const loadData = async () => {
    setIsLoading(true);
    await Promise.all([
      loadTools(),
      loadCategories(),
      loadStats(),
    ]);
    setIsLoading(false);
  };

  const loadTools = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const url = selectedCategory === 'all' 
        ? `${API_BASE}/admin-toolbox.php`
        : `${API_BASE}/admin-toolbox.php?category=${selectedCategory}`;
      
      const response = await fetch(url, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setTools(data.tools || []);
      }
    } catch (error) {
      console.error('Error loading tools:', error);
    }
  };

  const loadCategories = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/admin-toolbox.php?action=categories`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setCategories(data.categories || []);
      }
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadStats = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/admin-toolbox.php?action=stats`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const loadContacts = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/admin-toolbox.php?action=contacts`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setContacts(data.contacts || []);
      }
    } catch (error) {
      console.error('Error loading contacts:', error);
    }
  };

  const handleDeleteTool = async (toolId) => {
    if (!confirm('¿Estás seguro de eliminar esta herramienta?')) return;
    
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/admin-toolbox.php?id=${toolId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        loadTools();
      }
    } catch (error) {
      console.error('Error deleting tool:', error);
    }
  };

  const filteredTools = tools.filter(tool => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      tool.name?.toLowerCase().includes(search) ||
      tool.provider_name?.toLowerCase().includes(search) ||
      tool.category?.toLowerCase().includes(search)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Caja de Herramientas</h1>
          <p className="text-gray-500">Gestiona los servicios y proveedores</p>
        </div>
        <button
          onClick={() => {
            setEditingTool(null);
            setShowModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45] transition-colors"
        >
          <Plus size={20} />
          Nueva Herramienta
        </button>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-4 border border-gray-200"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Briefcase size={20} className="text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.total_tools}</p>
                <p className="text-sm text-gray-500">Herramientas</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-4 border border-gray-200"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Check size={20} className="text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.active_tools}</p>
                <p className="text-sm text-gray-500">Activas</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-4 border border-gray-200"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users size={20} className="text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.contacts_this_month}</p>
                <p className="text-sm text-gray-500">Contactos/mes</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-4 border border-gray-200"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Award size={20} className="text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.total_points_used}</p>
                <p className="text-sm text-gray-500">Puntos usados</p>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Tabs */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('tools')}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === 'tools'
                ? 'text-[#1e3a5f] border-b-2 border-[#1e3a5f]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Herramientas ({tools.length})
          </button>
          <button
            onClick={() => {
              setActiveTab('contacts');
              loadContacts();
            }}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === 'contacts'
                ? 'text-[#1e3a5f] border-b-2 border-[#1e3a5f]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Contactos Recientes
          </button>
        </div>

        {activeTab === 'tools' && (
          <div className="p-4">
            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar herramientas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
              >
                <option value="all">Todas las categorías</option>
                {categories.map(cat => (
                  <option key={cat.slug} value={cat.slug}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Tools List */}
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-[#1e3a5f] animate-spin" />
              </div>
            ) : filteredTools.length > 0 ? (
              <div className="space-y-4">
                {filteredTools.map((tool, index) => (
                  <motion.div
                    key={tool.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
                        {tool.cover_image ? (
                          <img src={tool.cover_image} alt={tool.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-3xl">{categoryIcons[tool.category] || '🔧'}</span>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-gray-900">{tool.name}</h3>
                          {tool.is_featured && (
                            <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded-full">Destacado</span>
                          )}
                          {!tool.is_active && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full">Inactivo</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500">{tool.provider_name || 'Sin proveedor'}</p>
                        <div className="flex items-center gap-4 mt-1 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <Eye size={12} />
                            {tool.total_views || 0} vistas
                          </span>
                          <span className="flex items-center gap-1">
                            <Users size={12} />
                            {tool.total_contacts || 0} contactos
                          </span>
                          <span className="flex items-center gap-1">
                            <Image size={12} />
                            {tool.portfolio_count || 0} trabajos
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-[#1e3a5f]/10 text-[#1e3a5f] rounded-full text-sm">
                        {categories.find(c => c.slug === tool.category)?.name || tool.category}
                      </span>
                      <button
                        onClick={() => {
                          setEditingTool(tool);
                          setShowModal(true);
                        }}
                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                      >
                        <Edit size={18} className="text-gray-500" />
                      </button>
                      <button
                        onClick={() => handleDeleteTool(tool.id)}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} className="text-red-500" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Briefcase size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No hay herramientas</h3>
                <p className="text-gray-500 mb-4">Crea tu primera herramienta para la caja de herramientas</p>
                <button
                  onClick={() => {
                    setEditingTool(null);
                    setShowModal(true);
                  }}
                  className="px-6 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45]"
                >
                  Crear herramienta
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'contacts' && (
          <div className="p-4">
            {contacts.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-gray-500 border-b border-gray-200">
                      <th className="pb-3 font-medium">Usuario</th>
                      <th className="pb-3 font-medium">Herramienta</th>
                      <th className="pb-3 font-medium">Tipo</th>
                      <th className="pb-3 font-medium">Puntos</th>
                      <th className="pb-3 font-medium">Fecha</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map((contact) => (
                      <tr key={contact.id} className="border-b border-gray-100">
                        <td className="py-3">
                          <div>
                            <p className="font-medium text-gray-900">{contact.user_name}</p>
                            <p className="text-sm text-gray-500">{contact.user_email}</p>
                          </div>
                        </td>
                        <td className="py-3">
                          <p className="font-medium text-gray-900">{contact.tool_name}</p>
                          <p className="text-sm text-gray-500">{contact.category}</p>
                        </td>
                        <td className="py-3">
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs capitalize">
                            {contact.contact_type}
                          </span>
                        </td>
                        <td className="py-3">
                          {contact.points_used > 0 ? (
                            <span className="text-[#d4af37] font-medium">-{contact.points_used} pts</span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="py-3 text-sm text-gray-500">
                          {new Date(contact.created_at).toLocaleDateString('es-ES')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-12">
                <Users size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Sin contactos</h3>
                <p className="text-gray-500">Los contactos de usuarios aparecerán aquí</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <ToolModal
            tool={editingTool}
            categories={categories}
            onClose={() => {
              setShowModal(false);
              setEditingTool(null);
            }}
            onSave={() => {
              setShowModal(false);
              setEditingTool(null);
              loadTools();
              loadStats();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ToolModal({ tool, categories, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: tool?.name || '',
    category: tool?.category || '',
    short_description: tool?.short_description || '',
    description: tool?.description || '',
    provider_name: tool?.provider_name || '',
    provider_email: tool?.provider_email || '',
    provider_phone: tool?.provider_phone || '',
    provider_whatsapp: tool?.provider_whatsapp || '',
    provider_website: tool?.provider_website || '',
    provider_bio: tool?.provider_bio || '',
    price_type: tool?.price_type || 'fixed',
    base_price: tool?.base_price || 0,
    member_price: tool?.member_price || 0,
    hourly_rate: tool?.hourly_rate || '',
    discount_percentage: tool?.discount_percentage || 10,
    points_accepted: tool?.points_accepted ?? true,
    max_points_discount: tool?.max_points_discount || 50,
    cover_image: tool?.cover_image || '',
    is_featured: tool?.is_featured || false,
    is_active: tool?.is_active ?? true,
  });
  const [portfolio, setPortfolio] = useState(tool?.portfolio || []);
  const [packages, setPackages] = useState(tool?.packages || []);
  const [isSaving, setIsSaving] = useState(false);
  const [activeSection, setActiveSection] = useState('basic');
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageUpload = async (e, type = 'cover') => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      const token = localStorage.getItem('ea_token');
      const formDataUpload = new FormData();
      formDataUpload.append('file', file);
      formDataUpload.append('category', 'toolbox');

      const response = await fetch(`${API_BASE}/upload.php`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formDataUpload
      });
      const data = await response.json();
      
      if (data.success) {
        if (type === 'cover') {
          setFormData({ ...formData, cover_image: data.url });
        }
      }
    } catch (error) {
      console.error('Error uploading image:', error);
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.category) {
      alert('Nombre y categoría son requeridos');
      return;
    }

    setIsSaving(true);
    try {
      const token = localStorage.getItem('ea_token');
      const url = `${API_BASE}/admin-toolbox.php`;
      
      const response = await fetch(url, {
        method: tool ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          packages
        })
      });
      const data = await response.json();
      
      if (data.success) {
        onSave();
      } else {
        alert(data.message || 'Error al guardar');
      }
    } catch (error) {
      console.error('Error saving tool:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const addPackage = () => {
    setPackages([...packages, {
      name: '',
      description: '',
      price: 0,
      member_price: 0,
      features: '',
      duration: '',
      is_popular: false
    }]);
  };

  const updatePackage = (index, field, value) => {
    const updated = [...packages];
    updated[index][field] = value;
    setPackages(updated);
  };

  const removePackage = (index) => {
    setPackages(packages.filter((_, i) => i !== index));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">
            {tool ? 'Editar Herramienta' : 'Nueva Herramienta'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X size={20} />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex border-b border-gray-200 px-4">
          {['basic', 'provider', 'pricing', 'packages'].map((section) => (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeSection === section
                  ? 'border-[#1e3a5f] text-[#1e3a5f]'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {section === 'basic' && 'Información'}
              {section === 'provider' && 'Proveedor'}
              {section === 'pricing' && 'Precios'}
              {section === 'packages' && 'Paquetes'}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 max-h-96 overflow-y-auto">
          {activeSection === 'basic' && (
            <div className="space-y-4">
              {/* Cover Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Imagen de portada</label>
                <div className="flex items-center gap-4">
                  <div className="w-32 h-20 rounded-lg bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                    {formData.cover_image ? (
                      <img src={formData.cover_image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <Camera size={24} className="text-gray-400" />
                    )}
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'cover')}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploadingImage}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
                  >
                    {isUploadingImage ? 'Subiendo...' : 'Subir imagen'}
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ej: Fotografía Profesional"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categoría *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                  >
                    <option value="">Seleccionar...</option>
                    {categories.map(cat => (
                      <option key={cat.slug} value={cat.slug}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descripción corta</label>
                <input
                  type="text"
                  value={formData.short_description}
                  onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                  placeholder="Breve descripción para la tarjeta"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descripción completa</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descripción detallada del servicio..."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>

              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_featured}
                    onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <span className="text-sm text-gray-700">Destacado</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                  <span className="text-sm text-gray-700">Activo</span>
                </label>
              </div>
            </div>
          )}

          {activeSection === 'provider' && (
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del proveedor</label>
                  <input
                    type="text"
                    value={formData.provider_name}
                    onChange={(e) => setFormData({ ...formData, provider_name: e.target.value })}
                    placeholder="Nombre o empresa"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.provider_email}
                    onChange={(e) => setFormData({ ...formData, provider_email: e.target.value })}
                    placeholder="correo@ejemplo.com"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                  <input
                    type="tel"
                    value={formData.provider_phone}
                    onChange={(e) => setFormData({ ...formData, provider_phone: e.target.value })}
                    placeholder="+52 123 456 7890"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
                  <input
                    type="tel"
                    value={formData.provider_whatsapp}
                    onChange={(e) => setFormData({ ...formData, provider_whatsapp: e.target.value })}
                    placeholder="+521234567890"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sitio web</label>
                <input
                  type="url"
                  value={formData.provider_website}
                  onChange={(e) => setFormData({ ...formData, provider_website: e.target.value })}
                  placeholder="https://ejemplo.com"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Biografía del proveedor</label>
                <textarea
                  value={formData.provider_bio}
                  onChange={(e) => setFormData({ ...formData, provider_bio: e.target.value })}
                  placeholder="Experiencia, especialidades, etc."
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
            </div>
          )}

          {activeSection === 'pricing' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de precio</label>
                <select
                  value={formData.price_type}
                  onChange={(e) => setFormData({ ...formData, price_type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                >
                  <option value="fixed">Precio fijo</option>
                  <option value="hourly">Por hora</option>
                  <option value="package">Por paquete</option>
                  <option value="quote">Cotización</option>
                </select>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Precio base ($)</label>
                  <input
                    type="number"
                    value={formData.base_price}
                    onChange={(e) => setFormData({ ...formData, base_price: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Precio miembro ($)</label>
                  <input
                    type="number"
                    value={formData.member_price}
                    onChange={(e) => setFormData({ ...formData, member_price: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tarifa por hora ($)</label>
                  <input
                    type="number"
                    value={formData.hourly_rate}
                    onChange={(e) => setFormData({ ...formData, hourly_rate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Descuento miembros (%)</label>
                  <input
                    type="number"
                    value={formData.discount_percentage}
                    onChange={(e) => setFormData({ ...formData, discount_percentage: e.target.value })}
                    min="0"
                    max="100"
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Máx. puntos canjeables</label>
                  <input
                    type="number"
                    value={formData.max_points_discount}
                    onChange={(e) => setFormData({ ...formData, max_points_discount: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.points_accepted}
                  onChange={(e) => setFormData({ ...formData, points_accepted: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300"
                />
                <span className="text-sm text-gray-700">Acepta puntos como descuento</span>
              </label>
            </div>
          )}

          {activeSection === 'packages' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">Agrega paquetes de precios opcionales</p>
                <button
                  onClick={addPackage}
                  className="flex items-center gap-1 px-3 py-1 text-sm text-[#1e3a5f] hover:bg-[#1e3a5f]/10 rounded-lg"
                >
                  <Plus size={16} />
                  Agregar paquete
                </button>
              </div>

              {packages.length > 0 ? (
                <div className="space-y-4">
                  {packages.map((pkg, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-gray-900">Paquete {index + 1}</h4>
                        <button
                          onClick={() => removePackage(index)}
                          className="p-1 hover:bg-red-100 rounded"
                        >
                          <Trash2 size={16} className="text-red-500" />
                        </button>
                      </div>
                      <div className="grid md:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={pkg.name}
                          onChange={(e) => updatePackage(index, 'name', e.target.value)}
                          placeholder="Nombre del paquete"
                          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        />
                        <input
                          type="number"
                          value={pkg.price}
                          onChange={(e) => updatePackage(index, 'price', e.target.value)}
                          placeholder="Precio"
                          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        />
                        <input
                          type="text"
                          value={pkg.duration}
                          onChange={(e) => updatePackage(index, 'duration', e.target.value)}
                          placeholder="Duración (ej: 2 horas)"
                          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        />
                        <input
                          type="number"
                          value={pkg.member_price}
                          onChange={(e) => updatePackage(index, 'member_price', e.target.value)}
                          placeholder="Precio miembro"
                          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        />
                        <textarea
                          value={pkg.features}
                          onChange={(e) => updatePackage(index, 'features', e.target.value)}
                          placeholder="Características (una por línea)"
                          rows={2}
                          className="md:col-span-2 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No hay paquetes. Haz clic en "Agregar paquete" para crear uno.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45] disabled:opacity-50 transition-colors"
          >
            {isSaving ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Save size={18} />
            )}
            {tool ? 'Guardar cambios' : 'Crear herramienta'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
