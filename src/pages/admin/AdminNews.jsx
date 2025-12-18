import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { newsAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import {
  FileText,
  Plus,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  Image,
  X,
  Save,
  Calendar,
  User,
  Tag,
  Clock,
  Send,
  MoreHorizontal,
  Loader2,
  RefreshCw,
} from 'lucide-react';

const categories = ['Anuncio', 'Evento', 'Programa', 'Noticia', 'Artículo', 'Caso de Éxito'];

export default function AdminNews() {
  const { user } = useAuth();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingNews, setEditingNews] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'Anuncio',
    featured: false,
    status: 'draft',
  });

  const fetchNews = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await newsAPI.getAll();
      if (data?.news) {
        setNews(data.news.map(n => ({
          id: n.id,
          title: n.title,
          excerpt: n.excerpt || '',
          content: n.content || '',
          author: n.author_name || 'Administrador',
          category: n.category || 'Anuncio',
          publishDate: n.publish_date || n.created_at,
          status: n.status || 'draft',
          featured: n.featured || false,
          views: n.views || 0,
          image: n.image,
        })));
      }
    } catch (err) {
      console.error('Error loading news:', err);
      setError('Error al cargar las noticias');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const filteredNews = activeTab === 'all' 
    ? news 
    : activeTab === 'published' 
    ? news.filter(n => n.status === 'published')
    : news.filter(n => n.status === 'draft');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    
    try {
      const newsData = {
        title: formData.title,
        excerpt: formData.excerpt,
        content: formData.content,
        category: formData.category,
        featured: formData.featured,
        status: formData.status,
      };

      if (editingNews) {
        await newsAPI.update(editingNews.id, newsData);
      } else {
        await newsAPI.create(newsData);
      }
      
      await fetchNews();
      setShowModal(false);
      setEditingNews(null);
      resetForm();
    } catch (err) {
      console.error('Error saving news:', err);
      setError('Error al guardar la noticia');
    } finally {
      setSaving(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      category: 'Anuncio',
      featured: false,
      status: 'draft',
    });
  };

  const handleEdit = (item) => {
    setEditingNews(item);
    setFormData({
      title: item.title,
      excerpt: item.excerpt,
      content: item.content,
      category: item.category,
      featured: item.featured,
      status: item.status,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (confirm('¿Estás seguro de eliminar esta noticia?')) {
      try {
        await newsAPI.delete(id);
        await fetchNews();
      } catch (err) {
        console.error('Error deleting news:', err);
        setError('Error al eliminar la noticia');
      }
    }
  };

  const toggleStatus = async (id) => {
    try {
      await newsAPI.toggleStatus(id);
      await fetchNews();
    } catch (err) {
      console.error('Error toggling status:', err);
      setError('Error al cambiar el estado');
    }
  };

  const openNewModal = () => {
    setEditingNews(null);
    resetForm();
    setShowModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Noticias y Anuncios</h1>
          <p className="text-gray-500">Mantén informada a la comunidad</p>
        </div>
      </div>

      <div>
          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-between">
              <p className="text-red-400">{error}</p>
              <button
                onClick={fetchNews}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
              >
                <RefreshCw size={16} />
                Reintentar
              </button>
            </div>
          )}

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === 'all' ? 'bg-gold-500 text-dark-950' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                Todas ({loading ? '...' : news.length})
              </button>
              <button
                onClick={() => setActiveTab('published')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === 'published' ? 'bg-gold-500 text-dark-950' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                Publicadas
              </button>
              <button
                onClick={() => setActiveTab('draft')}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === 'draft' ? 'bg-gold-500 text-dark-950' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                Borradores
              </button>
              <button
                onClick={fetchNews}
                disabled={loading}
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-colors disabled:opacity-50 ml-2"
              >
                <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
              </button>
            </div>
            <motion.button
              onClick={openNewModal}
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus size={18} />
              Nueva Noticia
            </motion.button>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 size={32} className="animate-spin text-gold-500" />
            </div>
          )}

          {/* Empty State */}
          {!loading && filteredNews.length === 0 && (
            <div className="text-center py-12">
              <FileText size={48} className="mx-auto text-gray-600 mb-4" />
              <p className="text-gray-400 mb-4">No hay noticias</p>
              <button onClick={openNewModal} className="btn-primary">
                <Plus size={18} />
                Crear primera noticia
              </button>
            </div>
          )}

          {/* News List */}
          {!loading && filteredNews.length > 0 && (
          <div className="space-y-4">
            {filteredNews.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 group"
              >
                <div className="flex items-start gap-6">
                  {/* Thumbnail Placeholder */}
                  <div className="w-32 h-24 rounded-xl bg-gradient-to-br from-primary-900/50 to-dark-900/50 flex items-center justify-center flex-shrink-0">
                    <FileText size={32} className="text-primary-400/50" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            item.status === 'published' 
                              ? 'bg-green-500/20 text-green-400' 
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {item.status === 'published' ? 'Publicado' : 'Borrador'}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-primary-500/20 text-primary-300 text-xs">
                            {item.category}
                          </span>
                          {item.featured && (
                            <span className="px-2 py-0.5 rounded-full bg-gold-500/20 text-gold-500 text-xs">
                              Destacado
                            </span>
                          )}
                        </div>
                        <h3 className="font-heading font-bold text-lg text-white">{item.title}</h3>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => toggleStatus(item.id)}
                          className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                          title={item.status === 'published' ? 'Despublicar' : 'Publicar'}
                        >
                          {item.status === 'published' ? (
                            <EyeOff size={16} className="text-gray-400" />
                          ) : (
                            <Send size={16} className="text-green-400" />
                          )}
                        </button>
                        <button
                          onClick={() => handleEdit(item)}
                          className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                        >
                          <Edit3 size={16} className="text-gray-400" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-2 rounded-lg hover:bg-red-500/20 transition-colors"
                        >
                          <Trash2 size={16} className="text-red-400" />
                        </button>
                      </div>
                    </div>

                    <p className="text-gray-400 text-sm mb-3 line-clamp-2">{item.excerpt}</p>

                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <User size={12} />
                        {item.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {new Date(item.publishDate).toLocaleDateString('es-ES')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye size={12} />
                        {item.views.toLocaleString()} vistas
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          )}
      </div>

      {/* News Modal */}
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
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white rounded-t-2xl z-10">
                <h2 className="font-bold text-xl text-[#1e3a5f]">
                  {editingNews ? 'Editar Noticia' : 'Nueva Noticia'}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Título
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                    placeholder="Título de la noticia"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Extracto
                  </label>
                  <textarea
                    value={formData.excerpt}
                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent resize-none"
                    placeholder="Breve descripción que aparecerá en la lista"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contenido
                  </label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    rows={6}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent resize-none"
                    placeholder="Contenido completo de la noticia..."
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Categoría
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Estado
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                    >
                      <option value="draft">Borrador</option>
                      <option value="published">Publicar ahora</option>
                    </select>
                  </div>
                </div>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-5 h-5 rounded border-gray-300 text-[#d4af37] focus:ring-[#d4af37]"
                  />
                  <span className="text-gray-700">Marcar como destacado</span>
                </label>

                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-6 py-3 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#d4af37] text-white font-medium hover:bg-[#c9a432] transition-colors disabled:opacity-50"
                  >
                    {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                    {saving ? 'Guardando...' : editingNews ? 'Guardar Cambios' : 'Crear Noticia'}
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
