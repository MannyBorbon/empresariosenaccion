import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  Users,
  UserPlus,
  UserMinus,
  Search,
  Check,
  X,
  MessageSquare,
  BadgeCheck,
  Loader2,
  ChevronRight,
  Clock,
  Briefcase,
  MapPin,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

export default function MemberNetwork() {
  const { user } = useAuth();
  const [connections, setConnections] = useState([]);
  const [pendingRequests, setPendingRequests] = useState({ received: [], sent: [] });
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('connections');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    await Promise.all([
      loadConnections(),
      loadPendingRequests(),
      loadSuggestions()
    ]);
    setIsLoading(false);
  };

  const loadConnections = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/connections.php`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setConnections(data.connections || []);
      }
    } catch (error) {
      console.error('Error loading connections:', error);
    }
  };

  const loadPendingRequests = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/connections.php?status=pending`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setPendingRequests({
          received: data.received || [],
          sent: data.sent || []
        });
      }
    } catch (error) {
      console.error('Error loading pending requests:', error);
    }
  };

  const loadSuggestions = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/connections.php?action=suggestions`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setSuggestions(data.suggestions || []);
      }
    } catch (error) {
      console.error('Error loading suggestions:', error);
    }
  };

  const handleConnect = async (userId) => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/connections.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ user_id: userId })
      });
      const data = await response.json();
      
      if (data.success) {
        setSuggestions(prev => prev.filter(s => s.id !== userId));
        loadPendingRequests();
      }
    } catch (error) {
      console.error('Error sending connection:', error);
    }
  };

  const handleRespondToRequest = async (connectionId, action) => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/connections.php`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ connection_id: connectionId, action })
      });
      const data = await response.json();
      
      if (data.success) {
        loadData();
      }
    } catch (error) {
      console.error('Error responding to request:', error);
    }
  };

  const handleRemoveConnection = async (userId) => {
    if (!confirm('¿Estás seguro de eliminar esta conexión?')) return;
    
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/connections.php`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ user_id: userId })
      });
      const data = await response.json();
      
      if (data.success) {
        setConnections(prev => prev.filter(c => c.id !== userId));
      }
    } catch (error) {
      console.error('Error removing connection:', error);
    }
  };

  const filteredConnections = connections.filter(conn => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      conn.name?.toLowerCase().includes(search) ||
      conn.company?.toLowerCase().includes(search) ||
      conn.title?.toLowerCase().includes(search)
    );
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-gray-200 p-6"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Mi Red</h1>
            <p className="text-gray-500">Gestiona tus conexiones profesionales</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center px-4 py-2 bg-[#1e3a5f]/10 rounded-xl">
              <p className="text-2xl font-bold text-[#1e3a5f]">{connections.length}</p>
              <p className="text-sm text-gray-500">Conexiones</p>
            </div>
            {pendingRequests.received.length > 0 && (
              <div className="text-center px-4 py-2 bg-[#d4af37]/10 rounded-xl">
                <p className="text-2xl font-bold text-[#d4af37]">{pendingRequests.received.length}</p>
                <p className="text-sm text-gray-500">Pendientes</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Pending Requests Alert */}
      {pendingRequests.received.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#d4af37]/10 border border-[#d4af37]/20 rounded-2xl p-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#d4af37] rounded-full flex items-center justify-center">
                <UserPlus size={20} className="text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  Tienes {pendingRequests.received.length} solicitud{pendingRequests.received.length > 1 ? 'es' : ''} pendiente{pendingRequests.received.length > 1 ? 's' : ''}
                </p>
                <p className="text-sm text-gray-600">Revisa y responde a las solicitudes de conexión</p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('pending')}
              className="flex items-center gap-1 text-[#d4af37] font-medium hover:underline"
            >
              Ver todas
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      )}

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('connections')}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === 'connections'
                ? 'text-[#1e3a5f] border-b-2 border-[#1e3a5f]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Mis Conexiones ({connections.length})
          </button>
          <button
            onClick={() => setActiveTab('pending')}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors relative ${
              activeTab === 'pending'
                ? 'text-[#1e3a5f] border-b-2 border-[#1e3a5f]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Solicitudes
            {pendingRequests.received.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-[#d4af37] text-white text-xs rounded-full">
                {pendingRequests.received.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('suggestions')}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === 'suggestions'
                ? 'text-[#1e3a5f] border-b-2 border-[#1e3a5f]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Sugerencias
          </button>
        </div>

        {/* Connections Tab */}
        {activeTab === 'connections' && (
          <div className="p-4">
            {/* Search */}
            <div className="relative mb-4">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar en mis conexiones..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
              />
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-[#1e3a5f] animate-spin" />
              </div>
            ) : filteredConnections.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-4">
                {filteredConnections.map((connection, index) => (
                  <motion.div
                    key={connection.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <Link to={`/miembro/perfil/${connection.id}`} className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="relative flex-shrink-0">
                        {connection.avatar ? (
                          <img
                            src={connection.avatar}
                            alt={connection.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                            {connection.name?.charAt(0)}
                          </div>
                        )}
                        {connection.is_toolbox_provider && (
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#d4af37] rounded-full flex items-center justify-center">
                            <BadgeCheck size={12} className="text-white" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-900 truncate">{connection.name}</p>
                        <p className="text-sm text-gray-500 truncate">{connection.title}</p>
                        <p className="text-xs text-gray-400 truncate">{connection.company}</p>
                      </div>
                    </Link>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                        title="Enviar mensaje"
                      >
                        <MessageSquare size={18} className="text-gray-500" />
                      </button>
                      <button
                        onClick={() => handleRemoveConnection(connection.id)}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                        title="Eliminar conexión"
                      >
                        <UserMinus size={18} className="text-red-500" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Users size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {searchTerm ? 'Sin resultados' : 'No tienes conexiones aún'}
                </h3>
                <p className="text-gray-500 mb-4">
                  {searchTerm ? 'Intenta con otro término de búsqueda' : 'Explora las sugerencias y comienza a conectar'}
                </p>
                {!searchTerm && (
                  <button
                    onClick={() => setActiveTab('suggestions')}
                    className="px-6 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45] transition-colors"
                  >
                    Ver sugerencias
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* Pending Tab */}
        {activeTab === 'pending' && (
          <div className="p-4 space-y-6">
            {/* Received */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Solicitudes recibidas</h3>
              {pendingRequests.received.length > 0 ? (
                <div className="space-y-3">
                  {pendingRequests.received.map((request) => (
                    <div
                      key={request.connection_id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                    >
                      <Link to={`/miembro/perfil/${request.id}`} className="flex items-center gap-3">
                        {request.avatar ? (
                          <img
                            src={request.avatar}
                            alt={request.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                            {request.name?.charAt(0)}
                          </div>
                        )}
                        <div>
                          <p className="font-semibold text-gray-900">{request.name}</p>
                          <p className="text-sm text-gray-500">{request.title}</p>
                          <p className="text-xs text-gray-400">{request.company}</p>
                        </div>
                      </Link>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleRespondToRequest(request.connection_id, 'accept')}
                          className="flex items-center gap-1 px-4 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45] transition-colors"
                        >
                          <Check size={16} />
                          Aceptar
                        </button>
                        <button
                          onClick={() => handleRespondToRequest(request.connection_id, 'reject')}
                          className="flex items-center gap-1 px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <X size={16} />
                          Rechazar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm py-4">No tienes solicitudes pendientes</p>
              )}
            </div>

            {/* Sent */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Solicitudes enviadas</h3>
              {pendingRequests.sent.length > 0 ? (
                <div className="space-y-3">
                  {pendingRequests.sent.map((request) => (
                    <div
                      key={request.connection_id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                    >
                      <Link to={`/miembro/perfil/${request.id}`} className="flex items-center gap-3">
                        {request.avatar ? (
                          <img
                            src={request.avatar}
                            alt={request.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-gray-400 flex items-center justify-center text-white font-bold">
                            {request.name?.charAt(0)}
                          </div>
                        )}
                        <div>
                          <p className="font-semibold text-gray-900">{request.name}</p>
                          <p className="text-sm text-gray-500">{request.title}</p>
                          <p className="text-xs text-gray-400">{request.company}</p>
                        </div>
                      </Link>
                      <span className="flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
                        <Clock size={14} />
                        Pendiente
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm py-4">No tienes solicitudes enviadas</p>
              )}
            </div>
          </div>
        )}

        {/* Suggestions Tab */}
        {activeTab === 'suggestions' && (
          <div className="p-4">
            <p className="text-gray-500 text-sm mb-4">Personas que podrías conocer</p>
            
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-[#1e3a5f] animate-spin" />
              </div>
            ) : suggestions.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-4">
                {suggestions.map((suggestion, index) => (
                  <motion.div
                    key={suggestion.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="relative flex-shrink-0">
                        {suggestion.avatar ? (
                          <img
                            src={suggestion.avatar}
                            alt={suggestion.name}
                            className="w-14 h-14 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-14 h-14 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold text-lg">
                            {suggestion.name?.charAt(0)}
                          </div>
                        )}
                        {suggestion.is_toolbox_provider && (
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#d4af37] rounded-full flex items-center justify-center">
                            <BadgeCheck size={12} className="text-white" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link to={`/miembro/perfil/${suggestion.id}`} className="font-semibold text-gray-900 hover:text-[#1e3a5f]">
                          {suggestion.name}
                        </Link>
                        <p className="text-sm text-gray-500 truncate">{suggestion.title}</p>
                        <p className="text-xs text-gray-400 truncate">{suggestion.company}</p>
                        {suggestion.industry && (
                          <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                            <Briefcase size={12} />
                            {suggestion.industry}
                          </p>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => handleConnect(suggestion.id)}
                      className="w-full flex items-center justify-center gap-2 py-2 border border-[#1e3a5f] text-[#1e3a5f] rounded-lg hover:bg-[#1e3a5f] hover:text-white transition-colors"
                    >
                      <UserPlus size={18} />
                      Conectar
                    </button>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Users size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Sin sugerencias</h3>
                <p className="text-gray-500">No hay sugerencias disponibles en este momento</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
