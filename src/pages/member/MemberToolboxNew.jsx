import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  Briefcase,
  Search,
  Star,
  Award,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  ChevronRight,
  Loader2,
  X,
  Image,
  Play,
  ExternalLink,
  Clock,
  DollarSign,
  Check,
  Heart,
  Share2,
  ArrowLeft,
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

export default function MemberToolboxNew() {
  const { user } = useAuth();
  const [tools, setTools] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTool, setSelectedTool] = useState(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [myContacts, setMyContacts] = useState([]);
  const [activeTab, setActiveTab] = useState('tools');

  useEffect(() => {
    loadData();
  }, [selectedCategory]);

  const loadData = async () => {
    setIsLoading(true);
    await Promise.all([
      loadTools(),
      loadCategories(),
    ]);
    setIsLoading(false);
  };

  const loadTools = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const url = selectedCategory === 'all'
        ? `${API_BASE}/member-toolbox.php`
        : `${API_BASE}/member-toolbox.php?category=${selectedCategory}`;
      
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
      const response = await fetch(`${API_BASE}/member-toolbox.php?action=categories`, {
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

  const loadMyContacts = async () => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/member-toolbox.php?action=my-contacts`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setMyContacts(data.contacts || []);
      }
    } catch (error) {
      console.error('Error loading contacts:', error);
    }
  };

  const loadToolDetail = async (toolId) => {
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/member-toolbox.php?id=${toolId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setSelectedTool(data.tool);
      }
    } catch (error) {
      console.error('Error loading tool:', error);
    }
  };

  const filteredTools = tools.filter(tool => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      tool.name?.toLowerCase().includes(search) ||
      tool.provider_name?.toLowerCase().includes(search) ||
      tool.short_description?.toLowerCase().includes(search)
    );
  });

  const featuredTools = tools.filter(t => t.is_featured);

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
            <h1 className="text-2xl font-bold mb-2">🧰 Caja de Herramientas</h1>
            <p className="text-white/80">Servicios exclusivos con descuentos para miembros</p>
          </div>
          <div className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
            <Award size={24} className="text-[#d4af37]" />
            <div>
              <p className="text-sm text-white/70">Tus puntos</p>
              <p className="text-2xl font-bold">{user?.points || 0}</p>
            </div>
          </div>
        </div>
      </motion.div>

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
            Herramientas
          </button>
          <button
            onClick={() => {
              setActiveTab('my-contacts');
              loadMyContacts();
            }}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === 'my-contacts'
                ? 'text-[#1e3a5f] border-b-2 border-[#1e3a5f]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Mis Contactos
          </button>
        </div>

        {activeTab === 'tools' && (
          <div className="p-4">
            {/* Search */}
            <div className="relative mb-6">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar servicios..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
              />
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#1e3a5f] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                🔧 Todos
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                    selectedCategory === cat.slug
                      ? 'bg-[#1e3a5f] text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span>{categoryIcons[cat.slug] || '🔧'}</span>
                  {cat.name}
                  {cat.tools_count > 0 && (
                    <span className="text-xs opacity-70">({cat.tools_count})</span>
                  )}
                </button>
              ))}
            </div>

            {/* Featured Tools */}
            {selectedCategory === 'all' && featuredTools.length > 0 && (
              <div className="mb-8">
                <h2 className="text-lg font-bold text-gray-900 mb-4">⭐ Destacados</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {featuredTools.slice(0, 3).map((tool) => (
                    <ToolCard 
                      key={tool.id} 
                      tool={tool} 
                      onClick={() => loadToolDetail(tool.id)}
                      featured
                    />
                  ))}
                </div>
              </div>
            )}

            {/* All Tools */}
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-[#1e3a5f] animate-spin" />
              </div>
            ) : filteredTools.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTools.map((tool, index) => (
                  <ToolCard 
                    key={tool.id} 
                    tool={tool} 
                    onClick={() => loadToolDetail(tool.id)}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Briefcase size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No hay herramientas</h3>
                <p className="text-gray-500">No se encontraron servicios en esta categoría</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'my-contacts' && (
          <div className="p-4">
            {myContacts.length > 0 ? (
              <div className="space-y-4">
                {myContacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
                        {contact.cover_image ? (
                          <img src={contact.cover_image} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-2xl">{categoryIcons[contact.category] || '🔧'}</span>
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{contact.tool_name}</p>
                        <p className="text-sm text-gray-500">{contact.provider_name}</p>
                        <p className="text-xs text-gray-400">
                          {new Date(contact.created_at).toLocaleDateString('es-ES')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      {contact.points_used > 0 && (
                        <span className="text-[#d4af37] font-medium text-sm">
                          -{contact.points_used} pts
                        </span>
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        contact.status === 'completed' 
                          ? 'bg-green-100 text-green-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {contact.status === 'completed' ? 'Completado' : 'Contactado'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Phone size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Sin contactos</h3>
                <p className="text-gray-500">Aún no has contactado ningún servicio</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Tool Detail Modal */}
      <AnimatePresence>
        {selectedTool && (
          <ToolDetailModal
            tool={selectedTool}
            userPoints={user?.points || 0}
            onClose={() => setSelectedTool(null)}
            onContact={() => {
              setShowContactModal(true);
            }}
          />
        )}
      </AnimatePresence>

      {/* Contact Modal */}
      <AnimatePresence>
        {showContactModal && selectedTool && (
          <ContactModal
            tool={selectedTool}
            userPoints={user?.points || 0}
            onClose={() => {
              setShowContactModal(false);
              setSelectedTool(null);
            }}
            onSuccess={() => {
              setShowContactModal(false);
              setSelectedTool(null);
              loadMyContacts();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ToolCard({ tool, onClick, featured = false, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      className={`bg-white border rounded-xl overflow-hidden cursor-pointer hover:shadow-lg transition-all ${
        featured ? 'border-[#d4af37] ring-1 ring-[#d4af37]/20' : 'border-gray-200'
      }`}
    >
      {/* Image */}
      <div className="relative h-40 bg-gradient-to-br from-gray-100 to-gray-200">
        {tool.cover_image ? (
          <img src={tool.cover_image} alt={tool.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-6xl">{categoryIcons[tool.category] || '🔧'}</span>
          </div>
        )}
        {featured && (
          <div className="absolute top-2 left-2 px-2 py-1 bg-[#d4af37] text-white text-xs font-medium rounded-full">
            ⭐ Destacado
          </div>
        )}
        {tool.discount_percentage > 0 && (
          <div className="absolute top-2 right-2 px-2 py-1 bg-green-500 text-white text-xs font-medium rounded-full">
            -{tool.discount_percentage}% miembros
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1">{tool.name}</h3>
        <p className="text-sm text-gray-500 mb-2">{tool.provider_name}</p>
        <p className="text-sm text-gray-600 line-clamp-2 mb-3">
          {tool.short_description || 'Servicio profesional para tu negocio'}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {tool.rating > 0 && (
              <div className="flex items-center gap-1">
                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-medium">{tool.rating}</span>
              </div>
            )}
            {tool.portfolio_count > 0 && (
              <span className="text-xs text-gray-400">
                {tool.portfolio_count} trabajos
              </span>
            )}
          </div>
          {tool.member_price > 0 ? (
            <div className="text-right">
              <p className="text-xs text-gray-400 line-through">${tool.base_price}</p>
              <p className="font-bold text-[#1e3a5f]">${tool.member_price}</p>
            </div>
          ) : tool.base_price > 0 ? (
            <p className="font-bold text-[#1e3a5f]">Desde ${tool.base_price}</p>
          ) : (
            <p className="text-sm text-gray-500">Cotizar</p>
          )}
        </div>

        {tool.points_accepted && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <p className="text-xs text-[#d4af37] flex items-center gap-1">
              <Award size={12} />
              Acepta hasta {tool.max_points_discount} puntos
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function ToolDetailModal({ tool, userPoints, onClose, onContact }) {
  const [activeTab, setActiveTab] = useState('info');
  const [selectedImage, setSelectedImage] = useState(null);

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
        {/* Header Image */}
        <div className="relative h-48 bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f]">
          {tool.cover_image && (
            <img src={tool.cover_image} alt={tool.name} className="w-full h-full object-cover opacity-50" />
          )}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white"
          >
            <X size={20} />
          </button>
          <div className="absolute bottom-4 left-4 right-4">
            <h2 className="text-2xl font-bold text-white mb-1">{tool.name}</h2>
            <p className="text-white/80">{tool.provider_name}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          {['info', 'portfolio', 'reviews', 'packages'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'text-[#1e3a5f] border-b-2 border-[#1e3a5f]'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab === 'info' && 'Información'}
              {tab === 'portfolio' && `Portfolio (${tool.portfolio?.length || 0})`}
              {tab === 'reviews' && `Reseñas (${tool.reviews?.length || 0})`}
              {tab === 'packages' && `Paquetes (${tool.packages?.length || 0})`}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 max-h-64 overflow-y-auto">
          {activeTab === 'info' && (
            <div className="space-y-4">
              <p className="text-gray-600">{tool.description || tool.short_description}</p>
              
              {tool.provider_bio && (
                <div className="p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-medium text-gray-900 mb-2">Sobre el proveedor</h4>
                  <p className="text-sm text-gray-600">{tool.provider_bio}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm text-gray-500">Precio regular</p>
                  <p className="text-xl font-bold text-gray-900">
                    {tool.base_price > 0 ? `$${tool.base_price}` : 'Cotizar'}
                  </p>
                </div>
                <div className="p-4 bg-[#1e3a5f]/10 rounded-xl">
                  <p className="text-sm text-[#1e3a5f]">Precio miembro</p>
                  <p className="text-xl font-bold text-[#1e3a5f]">
                    {tool.member_price > 0 ? `$${tool.member_price}` : `${tool.discount_percentage}% desc.`}
                  </p>
                </div>
              </div>

              {tool.points_accepted && (
                <div className="p-4 bg-[#d4af37]/10 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Usa tus puntos</p>
                      <p className="text-sm text-gray-600">
                        Puedes usar hasta {tool.max_points_discount} puntos como descuento
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Tus puntos</p>
                      <p className="text-xl font-bold text-[#d4af37]">{userPoints}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'portfolio' && (
            <div>
              {tool.portfolio && tool.portfolio.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {tool.portfolio.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedImage(item)}
                      className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
                    >
                      <img
                        src={item.image_url}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <p className="text-white text-sm font-medium text-center px-2">{item.title}</p>
                      </div>
                      {item.video_url && (
                        <div className="absolute top-2 right-2 p-1 bg-black/50 rounded-full">
                          <Play size={16} className="text-white" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No hay trabajos en el portfolio
                </div>
              )}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              {tool.reviews && tool.reviews.length > 0 ? (
                <div className="space-y-4">
                  {tool.reviews.map((review) => (
                    <div key={review.id} className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-3 mb-2">
                        {review.user_avatar ? (
                          <img src={review.user_avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                            {review.user_name?.charAt(0)}
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-gray-900">{review.user_name}</p>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={12}
                                className={i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
                              />
                            ))}
                          </div>
                        </div>
                        {review.is_verified && (
                          <span className="ml-auto px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                            Verificado
                          </span>
                        )}
                      </div>
                      {review.review && <p className="text-sm text-gray-600">{review.review}</p>}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No hay reseñas todavía
                </div>
              )}
            </div>
          )}

          {activeTab === 'packages' && (
            <div>
              {tool.packages && tool.packages.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {tool.packages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className={`p-4 rounded-xl border-2 ${
                        pkg.is_popular ? 'border-[#d4af37] bg-[#d4af37]/5' : 'border-gray-200'
                      }`}
                    >
                      {pkg.is_popular && (
                        <span className="px-2 py-0.5 bg-[#d4af37] text-white text-xs rounded-full mb-2 inline-block">
                          Popular
                        </span>
                      )}
                      <h4 className="font-semibold text-gray-900">{pkg.name}</h4>
                      {pkg.duration && (
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <Clock size={12} />
                          {pkg.duration}
                        </p>
                      )}
                      <div className="my-3">
                        {pkg.member_price ? (
                          <>
                            <p className="text-sm text-gray-400 line-through">${pkg.price}</p>
                            <p className="text-2xl font-bold text-[#1e3a5f]">${pkg.member_price}</p>
                          </>
                        ) : (
                          <p className="text-2xl font-bold text-[#1e3a5f]">${pkg.price}</p>
                        )}
                      </div>
                      {pkg.features && (
                        <ul className="text-sm text-gray-600 space-y-1">
                          {pkg.features.split('\n').map((feature, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <Check size={14} className="text-green-500 mt-0.5 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No hay paquetes disponibles
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={onContact}
            className="w-full py-3 bg-[#1e3a5f] text-white rounded-xl font-semibold hover:bg-[#152a45] transition-colors flex items-center justify-center gap-2"
          >
            <Phone size={20} />
            Contactar Proveedor
          </button>
        </div>
      </motion.div>

      {/* Image Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-60 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white"
            >
              <X size={24} />
            </button>
            <img
              src={selectedImage.image_url}
              alt={selectedImage.title}
              className="max-w-full max-h-full object-contain"
            />
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <p className="text-white font-medium">{selectedImage.title}</p>
              {selectedImage.description && (
                <p className="text-white/70 text-sm">{selectedImage.description}</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

const MIN_POINTS_FOR_DISCOUNT = 25;

function ContactModal({ tool, userPoints, onClose, onSuccess }) {
  const [contactType, setContactType] = useState('whatsapp');
  const [pointsToUse, setPointsToUse] = useState(0);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactInfo, setContactInfo] = useState(null);

  const canUsePoints = userPoints >= MIN_POINTS_FOR_DISCOUNT;
  const maxPoints = Math.min(userPoints, tool.max_points_discount || 50);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/member-toolbox.php?action=contact&id=${tool.id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          contact_type: contactType,
          points_to_use: pointsToUse,
          message
        })
      });
      const data = await response.json();
      
      if (data.success) {
        setContactInfo(data.contact_info);
      } else {
        alert(data.message || 'Error al registrar contacto');
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const openContact = () => {
    if (contactType === 'whatsapp' && contactInfo?.whatsapp_link) {
      window.open(contactInfo.whatsapp_link, '_blank');
    } else if (contactType === 'phone' && contactInfo?.phone) {
      window.open(`tel:${contactInfo.phone}`, '_blank');
    } else if (contactType === 'email' && contactInfo?.email) {
      window.open(`mailto:${contactInfo.email}`, '_blank');
    } else if (contactType === 'website' && contactInfo?.website) {
      window.open(contactInfo.website, '_blank');
    }
    onSuccess();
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
        className="bg-white rounded-2xl w-full max-w-md"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Contactar Proveedor</h2>
          <p className="text-sm text-gray-500">{tool.name}</p>
        </div>

        {!contactInfo ? (
          <>
            <div className="p-6 space-y-4">
              {/* Contact Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ¿Cómo quieres contactar?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {tool.provider_whatsapp && (
                    <button
                      onClick={() => setContactType('whatsapp')}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-colors ${
                        contactType === 'whatsapp'
                          ? 'border-green-500 bg-green-50 text-green-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <MessageCircle size={20} />
                      WhatsApp
                    </button>
                  )}
                  {tool.provider_phone && (
                    <button
                      onClick={() => setContactType('phone')}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-colors ${
                        contactType === 'phone'
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Phone size={20} />
                      Teléfono
                    </button>
                  )}
                  {tool.provider_email && (
                    <button
                      onClick={() => setContactType('email')}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-colors ${
                        contactType === 'email'
                          ? 'border-purple-500 bg-purple-50 text-purple-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Mail size={20} />
                      Email
                    </button>
                  )}
                  {tool.provider_website && (
                    <button
                      onClick={() => setContactType('website')}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-colors ${
                        contactType === 'website'
                          ? 'border-orange-500 bg-orange-50 text-orange-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Globe size={20} />
                      Web
                    </button>
                  )}
                </div>
              </div>

              {/* Points */}
              {tool.points_accepted && (
                <div className={`p-4 rounded-xl ${canUsePoints ? 'bg-[#d4af37]/10' : 'bg-gray-100'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-medium text-gray-900">Usar puntos para descuento</p>
                      <p className="text-sm text-gray-600">
                        {canUsePoints 
                          ? '1 punto = $1 MXN de descuento' 
                          : `Necesitas minimo ${MIN_POINTS_FOR_DISCOUNT} puntos para usar descuentos`
                        }
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Tus puntos</p>
                      <p className={`font-bold ${canUsePoints ? 'text-[#d4af37]' : 'text-gray-400'}`}>{userPoints} pts</p>
                    </div>
                  </div>
                  {canUsePoints ? (
                    <>
                      <div className="flex items-center gap-4">
                        <input
                          type="range"
                          min="0"
                          max={maxPoints}
                          step="5"
                          value={pointsToUse}
                          onChange={(e) => setPointsToUse(parseInt(e.target.value))}
                          className="flex-1"
                        />
                        <span className="w-20 text-center font-semibold text-[#d4af37]">
                          {pointsToUse} pts
                        </span>
                      </div>
                      {pointsToUse > 0 && (
                        <p className="text-sm text-green-600 mt-2">
                          Obtendras ${pointsToUse} MXN de descuento!
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="text-sm text-gray-500">
                      Recomienda empresarios para ganar puntos y desbloquear descuentos.
                    </p>
                  )}
                </div>
              )}

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mensaje (opcional)
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Cuéntale al proveedor qué necesitas..."
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]/20"
                />
              </div>
            </div>

            <div className="p-4 border-t border-gray-200 flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1 py-3 bg-[#1e3a5f] text-white rounded-xl font-medium hover:bg-[#152a45] disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <>
                    <Check size={20} />
                    Confirmar
                  </>
                )}
              </button>
            </div>
          </>
        ) : (
          <div className="p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check size={32} className="text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">¡Contacto registrado!</h3>
            <p className="text-gray-600 mb-4">
              {pointsToUse > 0 && `Has usado ${pointsToUse} puntos. `}
              Menciona que eres miembro de Empresarios en Acción para obtener tu descuento.
            </p>
            
            <div className="p-4 bg-gray-50 rounded-xl mb-4">
              {contactType === 'whatsapp' && contactInfo.whatsapp && (
                <p className="font-mono text-lg">{contactInfo.whatsapp}</p>
              )}
              {contactType === 'phone' && contactInfo.phone && (
                <p className="font-mono text-lg">{contactInfo.phone}</p>
              )}
              {contactType === 'email' && contactInfo.email && (
                <p className="font-mono text-lg">{contactInfo.email}</p>
              )}
              {contactType === 'website' && contactInfo.website && (
                <p className="font-mono text-sm break-all">{contactInfo.website}</p>
              )}
            </div>

            <button
              onClick={openContact}
              className="w-full py-3 bg-[#1e3a5f] text-white rounded-xl font-semibold hover:bg-[#152a45] flex items-center justify-center gap-2"
            >
              <ExternalLink size={20} />
              Abrir {contactType === 'whatsapp' ? 'WhatsApp' : contactType === 'phone' ? 'Teléfono' : contactType === 'email' ? 'Email' : 'Sitio Web'}
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
