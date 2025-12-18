import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  Briefcase,
  Search,
  Star,
  BadgeCheck,
  Award,
  Filter,
  ChevronRight,
  Loader2,
  X,
  MessageSquare,
  Clock,
  CheckCircle,
  DollarSign,
  Percent,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

const serviceCategories = [
  { id: 'all', name: 'Todos', icon: '🔧' },
  { id: 'marketing', name: 'Marketing Digital', icon: '📱' },
  { id: 'design', name: 'Diseño Gráfico', icon: '🎨' },
  { id: 'web', name: 'Desarrollo Web', icon: '💻' },
  { id: 'legal', name: 'Legal', icon: '⚖️' },
  { id: 'accounting', name: 'Contabilidad', icon: '📊' },
  { id: 'consulting', name: 'Consultoría', icon: '💼' },
  { id: 'photo', name: 'Foto & Video', icon: '📸' },
];

export default function MemberToolbox() {
  const { user } = useAuth();
  const [providers, setProviders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [myRequests, setMyRequests] = useState({ as_client: [], as_provider: [] });
  const [activeTab, setActiveTab] = useState('providers');
  const [requestData, setRequestData] = useState({
    description: '',
    points_to_use: 0,
  });
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    loadProviders();
    loadMyRequests();
  }, [selectedCategory]);

  const loadProviders = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('ea_token');
      const url = selectedCategory === 'all' 
        ? `${API_BASE}/providers.php`
        : `${API_BASE}/providers.php?category=${selectedCategory}`;
      
      const response = await fetch(url, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setProviders(data.providers || []);
        setCategories(data.categories || []);
      }
    } catch (error) {
      console.error('Error loading providers:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMyRequests = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/providers.php?action=requests`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setMyRequests({
          as_client: data.as_client || [],
          as_provider: data.as_provider || []
        });
      }
    } catch (error) {
      console.error('Error loading requests:', error);
    }
  };

  const handleRequestService = async () => {
    if (!selectedProvider) return;

    setIsSending(true);
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/providers.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          provider_id: selectedProvider.id,
          service_category: selectedProvider.service_category,
          description: requestData.description,
          points_to_use: requestData.points_to_use
        })
      });
      const data = await response.json();
      
      if (data.success) {
        setShowRequestModal(false);
        setSelectedProvider(null);
        setRequestData({ description: '', points_to_use: 0 });
        loadMyRequests();
        alert('¡Solicitud enviada! El proveedor te contactará pronto.');
      } else {
        alert(data.message || 'Error al enviar solicitud');
      }
    } catch (error) {
      console.error('Error requesting service:', error);
    } finally {
      setIsSending(false);
    }
  };

  const filteredProviders = providers.filter(provider => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      provider.name?.toLowerCase().includes(search) ||
      provider.company?.toLowerCase().includes(search) ||
      provider.service_category?.toLowerCase().includes(search)
    );
  });

  const getStatusBadge = (status) => {
    const styles = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Pendiente' },
      accepted: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Aceptado' },
      in_progress: { bg: 'bg-purple-100', text: 'text-purple-700', label: 'En Progreso' },
      completed: { bg: 'bg-green-100', text: 'text-green-700', label: 'Completado' },
      cancelled: { bg: 'bg-red-100', text: 'text-red-700', label: 'Cancelado' },
    };
    const style = styles[status] || styles.pending;
    return (
      <span className={`px-2 py-1 ${style.bg} ${style.text} rounded-full text-xs font-medium`}>
        {style.label}
      </span>
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8f] rounded-2xl p-6 text-white"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold mb-2">Caja de Herramientas</h1>
            <p className="text-white/80">Encuentra proveedores verificados y usa tus puntos para obtener descuentos</p>
          </div>
          <div className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
            <Award size={24} className="text-[#d4af37]" />
            <div>
              <p className="text-sm text-white/70">Tus puntos disponibles</p>
              <p className="text-2xl font-bold">{user?.points || 0}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('providers')}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === 'providers'
                ? 'text-[#1e3a5f] border-b-2 border-[#1e3a5f]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Proveedores
          </button>
          <button
            onClick={() => setActiveTab('my-requests')}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === 'my-requests'
                ? 'text-[#1e3a5f] border-b-2 border-[#1e3a5f]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Mis Solicitudes
            {myRequests.as_client.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-[#1e3a5f] text-white text-xs rounded-full">
                {myRequests.as_client.length}
              </span>
            )}
          </button>
          {user?.is_toolbox_provider && (
            <button
              onClick={() => setActiveTab('provider-requests')}
              className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === 'provider-requests'
                  ? 'text-[#1e3a5f] border-b-2 border-[#1e3a5f]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Solicitudes Recibidas
              {myRequests.as_provider.filter(r => r.status === 'pending').length > 0 && (
                <span className="ml-2 px-2 py-0.5 bg-[#d4af37] text-white text-xs rounded-full">
                  {myRequests.as_provider.filter(r => r.status === 'pending').length}
                </span>
              )}
            </button>
          )}
        </div>

        {/* Providers Tab */}
        {activeTab === 'providers' && (
          <div className="p-4">
            {/* Search & Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar proveedores..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
              {serviceCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-[#1e3a5f] text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span>{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Providers Grid */}
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-[#1e3a5f] animate-spin" />
              </div>
            ) : filteredProviders.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProviders.map((provider, index) => (
                  <motion.div
                    key={provider.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => setSelectedProvider(provider)}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      {provider.avatar ? (
                        <img
                          src={provider.avatar}
                          alt={provider.name}
                          className="w-14 h-14 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold text-lg">
                          {provider.name?.charAt(0)}
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-gray-900 truncate">{provider.name}</h3>
                          <BadgeCheck size={16} className="text-[#d4af37] flex-shrink-0" />
                        </div>
                        <p className="text-sm text-gray-500 truncate">{provider.company}</p>
                      </div>
                    </div>

                    <div className="mb-3">
                      <span className="px-2 py-1 bg-[#1e3a5f]/10 text-[#1e3a5f] rounded-full text-xs font-medium">
                        {provider.service_category}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {provider.service_description || 'Proveedor verificado de servicios profesionales'}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-1">
                        <Star size={16} className="text-yellow-500 fill-yellow-500" />
                        <span className="font-semibold text-gray-900">{provider.rating || '5.0'}</span>
                        <span className="text-sm text-gray-500">({provider.total_services || 0})</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#d4af37]">
                        <Percent size={16} />
                        <span className="font-semibold">{provider.discount_percentage || 10}% desc.</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Briefcase size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No hay proveedores disponibles</h3>
                <p className="text-gray-500">Intenta con otra categoría o término de búsqueda</p>
              </div>
            )}
          </div>
        )}

        {/* My Requests Tab */}
        {activeTab === 'my-requests' && (
          <div className="p-4">
            {myRequests.as_client.length > 0 ? (
              <div className="space-y-4">
                {myRequests.as_client.map((request) => (
                  <div
                    key={request.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      {request.provider_avatar ? (
                        <img
                          src={request.provider_avatar}
                          alt={request.provider_name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                          {request.provider_name?.charAt(0)}
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-gray-900">{request.provider_name}</p>
                        <p className="text-sm text-gray-500">{request.service_category}</p>
                        <p className="text-xs text-gray-400">
                          {new Date(request.created_at).toLocaleDateString('es-ES')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {request.points_used > 0 && (
                        <span className="flex items-center gap-1 text-[#d4af37] text-sm">
                          <Award size={14} />
                          {request.points_used} pts
                        </span>
                      )}
                      {getStatusBadge(request.status)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Clock size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No tienes solicitudes</h3>
                <p className="text-gray-500">Explora los proveedores y solicita un servicio</p>
              </div>
            )}
          </div>
        )}

        {/* Provider Requests Tab */}
        {activeTab === 'provider-requests' && user?.is_toolbox_provider && (
          <div className="p-4">
            {myRequests.as_provider.length > 0 ? (
              <div className="space-y-4">
                {myRequests.as_provider.map((request) => (
                  <div
                    key={request.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      {request.client_avatar ? (
                        <img
                          src={request.client_avatar}
                          alt={request.client_name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-gray-400 flex items-center justify-center text-white font-bold">
                          {request.client_name?.charAt(0)}
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-gray-900">{request.client_name}</p>
                        <p className="text-sm text-gray-500">{request.client_company}</p>
                        <p className="text-xs text-gray-400">
                          {new Date(request.created_at).toLocaleDateString('es-ES')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusBadge(request.status)}
                      {request.status === 'pending' && (
                        <div className="flex gap-2">
                          <button className="px-3 py-1 bg-green-500 text-white rounded-lg text-sm hover:bg-green-600">
                            Aceptar
                          </button>
                          <button className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600">
                            Rechazar
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <MessageSquare size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No tienes solicitudes</h3>
                <p className="text-gray-500">Las solicitudes de servicio aparecerán aquí</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Provider Detail Modal */}
      <AnimatePresence>
        {selectedProvider && !showRequestModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProvider(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="relative h-32 bg-gradient-to-r from-[#1e3a5f] to-[#2d5a8f]">
                <button
                  onClick={() => setSelectedProvider(null)}
                  className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Content */}
              <div className="relative px-6 pb-6">
                <div className="absolute -top-12 left-6">
                  {selectedProvider.avatar ? (
                    <img
                      src={selectedProvider.avatar}
                      alt={selectedProvider.name}
                      className="w-24 h-24 rounded-full border-4 border-white object-cover"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full border-4 border-white bg-[#1e3a5f] flex items-center justify-center text-white text-3xl font-bold">
                      {selectedProvider.name?.charAt(0)}
                    </div>
                  )}
                </div>

                <div className="pt-14">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-xl font-bold text-gray-900">{selectedProvider.name}</h2>
                    <BadgeCheck size={20} className="text-[#d4af37]" />
                  </div>
                  <p className="text-gray-600">{selectedProvider.company}</p>
                  <p className="text-sm text-gray-500">{selectedProvider.title}</p>

                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center gap-1">
                      <Star size={18} className="text-yellow-500 fill-yellow-500" />
                      <span className="font-semibold">{selectedProvider.rating || '5.0'}</span>
                    </div>
                    <span className="text-gray-300">|</span>
                    <span className="text-sm text-gray-500">
                      {selectedProvider.total_services || 0} servicios completados
                    </span>
                  </div>

                  <div className="mt-4 p-4 bg-[#d4af37]/10 rounded-xl">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">Descuento para miembros:</span>
                      <span className="text-xl font-bold text-[#d4af37]">
                        {selectedProvider.discount_percentage || 10}%
                      </span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Servicio</h3>
                    <span className="px-3 py-1 bg-[#1e3a5f]/10 text-[#1e3a5f] rounded-full text-sm font-medium">
                      {selectedProvider.service_category}
                    </span>
                  </div>

                  {selectedProvider.service_description && (
                    <div className="mt-4">
                      <h3 className="font-semibold text-gray-900 mb-2">Descripción</h3>
                      <p className="text-gray-600 text-sm">{selectedProvider.service_description}</p>
                    </div>
                  )}

                  <button
                    onClick={() => setShowRequestModal(true)}
                    className="w-full mt-6 py-3 bg-[#1e3a5f] text-white rounded-xl font-semibold hover:bg-[#152a45] transition-colors"
                  >
                    Solicitar Servicio
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Request Service Modal */}
      <AnimatePresence>
        {showRequestModal && selectedProvider && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowRequestModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-md"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">Solicitar Servicio</h2>
                <p className="text-sm text-gray-500 mt-1">
                  Solicitar a {selectedProvider.name}
                </p>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Describe lo que necesitas
                  </label>
                  <textarea
                    value={requestData.description}
                    onChange={(e) => setRequestData({ ...requestData, description: e.target.value })}
                    placeholder="Cuéntale al proveedor qué servicio necesitas..."
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Usar puntos (opcional)
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="0"
                      max={user?.points || 0}
                      step="10"
                      value={requestData.points_to_use}
                      onChange={(e) => setRequestData({ ...requestData, points_to_use: parseInt(e.target.value) })}
                      className="flex-1"
                    />
                    <span className="w-20 text-center font-semibold text-[#d4af37]">
                      {requestData.points_to_use} pts
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Tienes {user?.points || 0} puntos disponibles
                  </p>
                </div>
              </div>

              <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
                <button
                  onClick={() => setShowRequestModal(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleRequestService}
                  disabled={isSending}
                  className="flex items-center gap-2 px-6 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45] disabled:opacity-50 transition-colors"
                >
                  {isSending ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <CheckCircle size={18} />
                  )}
                  Enviar Solicitud
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
