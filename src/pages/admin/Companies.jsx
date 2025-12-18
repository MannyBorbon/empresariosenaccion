import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  MapPin,
  Globe,
  Users,
  Download,
  ChevronLeft,
  ChevronRight,
  Loader2,
  X,
  Save,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

const industries = [
  'Todas',
  'Tecnología',
  'Marketing',
  'Consultoría',
  'Finanzas',
  'Salud',
  'Educación',
  'Retail',
  'Manufactura',
];

export default function Companies() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('Todas');
  const [currentPage, setCurrentPage] = useState(1);
  const [companies, setCompanies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('view'); // 'view', 'edit', 'create'
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    industry: 'Tecnología',
    location: '',
    website: '',
    employees: 0,
    status: 'active',
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadCompanies();
  }, []);

  const loadCompanies = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/admin/companies.php`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success && data.companies) {
        setCompanies(data.companies);
      } else {
        // Fallback to sample data if API not ready
        setCompanies([
          { id: 1, name: 'Tech Solutions SA', industry: 'Tecnología', location: 'Ciudad de México', website: 'techsolutions.mx', employees: 45, members: 3, status: 'active', logo: null },
          { id: 2, name: 'Marketing Pro', industry: 'Marketing', location: 'Guadalajara', website: 'marketingpro.com', employees: 28, members: 2, status: 'active', logo: null },
          { id: 3, name: 'Consulting Group', industry: 'Consultoría', location: 'Monterrey', website: 'consultinggroup.mx', employees: 120, members: 5, status: 'active', logo: null },
          { id: 4, name: 'FinanceHub', industry: 'Finanzas', location: 'Ciudad de México', website: 'financehub.com', employees: 67, members: 4, status: 'pending', logo: null },
          { id: 5, name: 'HealthCare Plus', industry: 'Salud', location: 'Puebla', website: 'healthcareplus.mx', employees: 89, members: 2, status: 'active', logo: null },
        ]);
      }
    } catch (error) {
      console.error('Error loading companies:', error);
      // Fallback data
      setCompanies([
        { id: 1, name: 'Tech Solutions SA', industry: 'Tecnología', location: 'Ciudad de México', website: 'techsolutions.mx', employees: 45, members: 3, status: 'active', logo: null },
        { id: 2, name: 'Marketing Pro', industry: 'Marketing', location: 'Guadalajara', website: 'marketingpro.com', employees: 28, members: 2, status: 'active', logo: null },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleView = (company) => {
    setSelectedCompany(company);
    setModalMode('view');
    setShowModal(true);
  };

  const handleEdit = (company) => {
    setSelectedCompany(company);
    setFormData({
      name: company.name || '',
      industry: company.industry || 'Tecnología',
      location: company.location || '',
      website: company.website || '',
      employees: company.employees || 0,
      status: company.status || 'active',
    });
    setModalMode('edit');
    setShowModal(true);
  };

  const handleCreate = () => {
    setSelectedCompany(null);
    setFormData({
      name: '',
      industry: 'Tecnología',
      location: '',
      website: '',
      employees: 0,
      status: 'active',
    });
    setModalMode('create');
    setShowModal(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const token = localStorage.getItem('ea_token');
      const url = `${API_BASE}/admin/companies.php`;
      
      const response = await fetch(url, {
        method: modalMode === 'create' ? 'POST' : 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(modalMode === 'edit' ? { ...formData, id: selectedCompany?.id } : formData)
      });
      
      const data = await response.json();
      if (data.success) {
        if (modalMode === 'create') {
          setCompanies(prev => [...prev, { ...formData, id: data.id || Date.now(), members: 0 }]);
        } else {
          setCompanies(prev => prev.map(c => c.id === selectedCompany.id ? { ...c, ...formData } : c));
        }
        setShowModal(false);
      } else {
        alert(data.error || 'Error al guardar');
      }
    } catch (error) {
      console.error('Error saving company:', error);
      // Optimistic update for demo
      if (modalMode === 'create') {
        setCompanies(prev => [...prev, { ...formData, id: Date.now(), members: 0 }]);
      } else {
        setCompanies(prev => prev.map(c => c.id === selectedCompany.id ? { ...c, ...formData } : c));
      }
      setShowModal(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (companyId) => {
    if (!confirm('¿Estás seguro de eliminar esta empresa?')) return;
    
    try {
      const token = localStorage.getItem('ea_token');
      await fetch(`${API_BASE}/admin/companies.php?id=${companyId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setCompanies(prev => prev.filter(c => c.id !== companyId));
    } catch (error) {
      console.error('Error deleting company:', error);
      setCompanies(prev => prev.filter(c => c.id !== companyId));
    }
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Nombre,Industria,Ubicación,Website,Empleados,Miembros,Estado\n"
      + companies.map(c => `${c.name},${c.industry},${c.location},${c.website},${c.employees},${c.members},${c.status}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "empresas.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const stats = [
    { label: 'Total Empresas', value: companies.length, icon: Building2, color: 'bg-blue-500' },
    { label: 'Activas', value: companies.filter(c => c.status === 'active').length, icon: Building2, color: 'bg-green-500' },
    { label: 'Pendientes', value: companies.filter(c => c.status === 'pending').length, icon: Building2, color: 'bg-yellow-500' },
    { label: 'Miembros Totales', value: companies.reduce((acc, c) => acc + (c.members || 0), 0), icon: Users, color: 'bg-purple-500' },
  ];

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.industry.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesIndustry = selectedIndustry === 'Todas' || company.industry === selectedIndustry;
    return matchesSearch && matchesIndustry;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Empresas</h1>
          <p className="text-gray-500">Gestiona las empresas registradas en la plataforma</p>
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
            onClick={handleCreate}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] rounded-lg hover:bg-[#152a45] transition-colors"
          >
            <Plus size={16} />
            Nueva Empresa
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 text-[#1e3a5f] animate-spin" />
        </div>
      )}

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

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nombre o industria..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
            />
          </div>
          <select
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] bg-white"
          >
            {industries.map((industry) => (
              <option key={industry} value={industry}>{industry}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Companies Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCompanies.map((company, index) => (
          <motion.div
            key={company.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 bg-[#1e3a5f] rounded-xl flex items-center justify-center">
                {company.logo ? (
                  <img src={company.logo} alt={company.name} className="w-full h-full object-cover rounded-xl" />
                ) : (
                  <Building2 size={28} className="text-[#d4af37]" />
                )}
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                company.status === 'active' 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-yellow-100 text-yellow-700'
              }`}>
                {company.status === 'active' ? 'Activa' : 'Pendiente'}
              </span>
            </div>

            <h3 className="font-bold text-lg text-[#1e3a5f] mb-1">{company.name}</h3>
            <p className="text-sm text-[#d4af37] font-medium mb-3">{company.industry}</p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin size={14} />
                <span>{company.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Globe size={14} />
                <span>{company.website}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Users size={14} />
                <span>{company.employees} empleados • {company.members} miembros</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
              <button 
                onClick={() => handleView(company)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-[#1e3a5f] bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Eye size={16} />
                Ver
              </button>
              <button 
                onClick={() => handleEdit(company)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-white bg-[#1e3a5f] rounded-lg hover:bg-[#152a45] transition-colors"
              >
                <Edit size={16} />
                Editar
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredCompanies.length === 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <Building2 size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No se encontraron empresas</h3>
          <p className="text-gray-500 mb-4">Intenta ajustar los filtros de búsqueda</p>
        </div>
      )}

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Mostrando {filteredCompanies.length} de {companies.length} empresas
        </p>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50" disabled>
            <ChevronLeft size={16} />
          </button>
          <button className="px-3 py-1 rounded-lg bg-[#1e3a5f] text-white text-sm font-medium">1</button>
          <button className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50" disabled>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-auto"
          >
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">
                {modalMode === 'view' ? 'Detalles de Empresa' : modalMode === 'edit' ? 'Editar Empresa' : 'Nueva Empresa'}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4 space-y-4">
              {modalMode === 'view' && selectedCompany ? (
                <>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-[#1e3a5f] rounded-xl flex items-center justify-center">
                      <Building2 size={32} className="text-[#d4af37]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1e3a5f]">{selectedCompany.name}</h3>
                      <p className="text-[#d4af37] font-medium">{selectedCompany.industry}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-500">Ubicación</label>
                      <p className="font-medium text-gray-900">{selectedCompany.location}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Website</label>
                      <p className="font-medium text-gray-900">{selectedCompany.website}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Empleados</label>
                      <p className="font-medium text-gray-900">{selectedCompany.employees}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Miembros EA</label>
                      <p className="font-medium text-gray-900">{selectedCompany.members || 0}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Estado</label>
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${
                        selectedCompany.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {selectedCompany.status === 'active' ? 'Activa' : 'Pendiente'}
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la Empresa</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                      placeholder="Ej: Tech Solutions SA"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Industria</label>
                    <select
                      value={formData.industry}
                      onChange={(e) => setFormData(prev => ({ ...prev, industry: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] bg-white"
                    >
                      {industries.filter(i => i !== 'Todas').map(ind => (
                        <option key={ind} value={ind}>{ind}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ubicación</label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                      placeholder="Ej: Ciudad de México"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                    <input
                      type="text"
                      value={formData.website}
                      onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                      placeholder="Ej: empresa.com"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Empleados</label>
                      <input
                        type="number"
                        value={formData.employees}
                        onChange={(e) => setFormData(prev => ({ ...prev, employees: parseInt(e.target.value) || 0 }))}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] bg-white"
                      >
                        <option value="active">Activa</option>
                        <option value="pending">Pendiente</option>
                      </select>
                    </div>
                  </div>
                </>
              )}
            </div>
            
            <div className="p-4 border-t border-gray-200 flex justify-end gap-2">
              {modalMode === 'view' ? (
                <>
                  <button 
                    onClick={() => handleEdit(selectedCompany)}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45]"
                  >
                    Cerrar
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                  >
                    Cancelar
                  </button>
                  <button 
                    onClick={handleSave}
                    disabled={isSaving || !formData.name}
                    className="flex items-center gap-2 px-4 py-2 bg-[#1e3a5f] text-white rounded-lg hover:bg-[#152a45] disabled:opacity-50"
                  >
                    {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                    {modalMode === 'create' ? 'Crear' : 'Guardar'}
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
