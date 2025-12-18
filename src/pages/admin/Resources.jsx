import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Search,
  Download,
  Eye,
  Trash2,
  File,
  Image,
  Video,
  Link,
  FolderOpen,
  Upload,
  Loader2,
  X,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';
const resourceTypes = ['Todos', 'Documentos', 'Imagenes', 'Videos', 'Enlaces'];

export default function Resources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('Todos');
  const [resources, setResources] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/admin/resources.php`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setResources(data.resources || []);
      }
    } catch (error) {
      console.error('Error loading resources:', error);
      setResources([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleView = (resource) => {
    setSelectedResource(resource);
    setShowModal(true);
  };

  const handleDownload = (resource) => {
    if (resource.url) {
      window.open(resource.url, '_blank');
    }
  };

  const handleDelete = async (resourceId) => {
    if (!confirm('¿Estas seguro de eliminar este recurso?')) return;
    
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/admin/resources.php?id=${resourceId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setResources(prev => prev.filter(r => r.id !== resourceId));
      }
    } catch (error) {
      console.error('Error deleting resource:', error);
      setResources(prev => prev.filter(r => r.id !== resourceId));
    }
  };

  const handleUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.gif,.mp4,.mov';
    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      
      const formData = new FormData();
      formData.append('file', file);
      formData.append('category', 'general');
      
      try {
        const token = localStorage.getItem('ea_token');
        const response = await fetch(`${API_BASE}/upload.php`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
          body: formData
        });
        const data = await response.json();
        if (data.success) {
          loadResources();
          alert('Recurso subido correctamente');
        } else {
          alert('Error al subir: ' + (data.error || 'Error desconocido'));
        }
      } catch (error) {
        console.error('Error uploading:', error);
        alert('Error al subir el recurso');
      }
    };
    input.click();
  };

  const stats = [
    { label: 'Total Recursos', value: resources.length, icon: FolderOpen, color: 'bg-blue-500' },
    { label: 'Documentos', value: resources.filter(r => r.type === 'document').length, icon: FileText, color: 'bg-green-500' },
    { label: 'Imagenes', value: resources.filter(r => r.type === 'image').length, icon: Image, color: 'bg-purple-500' },
    { label: 'Videos', value: resources.filter(r => r.type === 'video').length, icon: Video, color: 'bg-red-500' },
  ];

  const filteredResources = resources.filter(r => {
    const matchesSearch = r.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'Todos' || 
      (selectedType === 'Documentos' && r.type === 'document') ||
      (selectedType === 'Imagenes' && r.type === 'image') ||
      (selectedType === 'Videos' && r.type === 'video') ||
      (selectedType === 'Enlaces' && r.type === 'link');
    return matchesSearch && matchesType;
  });

  const getTypeIcon = (type) => {
    switch (type) {
      case 'document': return FileText;
      case 'image': return Image;
      case 'video': return Video;
      case 'link': return Link;
      default: return File;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'document': return 'bg-blue-100 text-blue-600';
      case 'image': return 'bg-purple-100 text-purple-600';
      case 'video': return 'bg-red-100 text-red-600';
      case 'link': return 'bg-green-100 text-green-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Recursos</h1>
          <p className="text-gray-500">Gestiona los recursos y archivos de la comunidad</p>
        </div>
        <button 
          onClick={handleUpload}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] rounded-lg hover:bg-[#152a45] transition-colors"
        >
          <Upload size={16} />
          Subir Recurso
        </button>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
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

      {/* Resources Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl border border-gray-200"
      >
        {/* Filters */}
        <div className="p-4 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar recursos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
              />
            </div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] bg-white"
            >
              {resourceTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-8 text-center">
              <Loader2 size={32} className="mx-auto text-[#1e3a5f] animate-spin" />
            </div>
          ) : filteredResources.length === 0 ? (
            <div className="p-8 text-center">
              <FolderOpen size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No hay recursos</h3>
              <p className="text-gray-500 text-sm">Los recursos apareceran cuando los subas</p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                  <th className="px-6 py-4 font-medium">Recurso</th>
                  <th className="px-6 py-4 font-medium">Categoria</th>
                  <th className="px-6 py-4 font-medium">Tipo</th>
                  <th className="px-6 py-4 font-medium">Fecha</th>
                  <th className="px-6 py-4 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredResources.map((resource) => {
                  const TypeIcon = getTypeIcon(resource.type);
                  return (
                    <tr key={resource.id} className="text-sm hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getTypeColor(resource.type)}`}>
                            <TypeIcon size={20} />
                          </div>
                          <span className="font-medium text-gray-900">{resource.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                          {resource.category || 'General'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500 capitalize">{resource.type || 'archivo'}</td>
                      <td className="px-6 py-4 text-gray-500">
                        {resource.created_at ? new Date(resource.created_at).toLocaleDateString('es-ES') : '-'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => handleView(resource)}
                            className="p-2 rounded-lg hover:bg-gray-100" 
                            title="Ver"
                          >
                            <Eye size={16} className="text-gray-500" />
                          </button>
                          <button 
                            onClick={() => handleDownload(resource)}
                            className="p-2 rounded-lg hover:bg-gray-100" 
                            title="Descargar"
                          >
                            <Download size={16} className="text-gray-500" />
                          </button>
                          <button 
                            onClick={() => handleDelete(resource.id)}
                            className="p-2 rounded-lg hover:bg-red-100" 
                            title="Eliminar"
                          >
                            <Trash2 size={16} className="text-red-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </motion.div>

      {/* View Resource Modal */}
      {showModal && selectedResource && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl w-full max-w-lg"
          >
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Detalles del Recurso</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="text-sm text-gray-500">Nombre</label>
                <p className="font-medium text-gray-900">{selectedResource.name}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Tipo</label>
                <p className="font-medium text-gray-900 capitalize">{selectedResource.type}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Categoria</label>
                <p className="font-medium text-gray-900">{selectedResource.category || 'General'}</p>
              </div>
              {selectedResource.url && (
                <div>
                  <label className="text-sm text-gray-500">URL</label>
                  <a href={selectedResource.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline block truncate">
                    {selectedResource.url}
                  </a>
                </div>
              )}
            </div>
            <div className="p-4 border-t border-gray-200 flex justify-end gap-2">
              {selectedResource.url && (
                <button 
                  onClick={() => handleDownload(selectedResource)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                >
                  Descargar
                </button>
              )}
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
