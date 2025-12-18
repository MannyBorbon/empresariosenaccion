import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Network,
  Users,
  Search,
  Filter,
  Download,
  ChevronDown,
  ChevronRight,
  User,
  Building2,
  TrendingUp,
  Award,
  Eye,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

export default function NetworkGenealogy() {
  const navigate = useNavigate();
  const [expandedNodes, setExpandedNodes] = useState([]);
  const [viewMode, setViewMode] = useState('tree');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [networkTree, setNetworkTree] = useState([]);
  const [networkStats, setNetworkStats] = useState([]);
  const [topReferrers, setTopReferrers] = useState([]);

  useEffect(() => {
    loadNetworkData();
  }, []);

  const loadNetworkData = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/admin/network.php`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      
      if (data.success) {
        setNetworkTree(data.networkTree || []);
        setTopReferrers(data.topReferrers || []);
        
        // Set stats from API
        const stats = data.stats || {};
        setNetworkStats([
          { label: 'Total en Red', value: stats.totalInNetwork || 0, icon: Users, color: 'bg-blue-500' },
          { label: 'Niveles Activos', value: stats.activeLevels || 0, icon: Network, color: 'bg-purple-500' },
          { label: 'Referidos Este Mes', value: stats.referralsThisMonth || 0, icon: TrendingUp, color: 'bg-green-500' },
          { label: 'Top Referidores', value: stats.topReferrersCount || 0, icon: Award, color: 'bg-orange-500' },
        ]);
        
        // Expand first node by default
        if (data.networkTree && data.networkTree.length > 0) {
          setExpandedNodes([data.networkTree[0].id.toString()]);
        }
      }
    } catch (error) {
      console.error('Error loading network data:', error);
      setNetworkStats([
        { label: 'Total en Red', value: 0, icon: Users, color: 'bg-blue-500' },
        { label: 'Niveles Activos', value: 0, icon: Network, color: 'bg-purple-500' },
        { label: 'Referidos Este Mes', value: 0, icon: TrendingUp, color: 'bg-green-500' },
        { label: 'Top Referidores', value: 0, icon: Award, color: 'bg-orange-500' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Nombre,Empresa,Rol,Referidos,Nivel\n"
      + networkTree.flatMap(node => flattenTree(node)).map(n => `${n.name},${n.company},${n.role},${n.referrals},${n.level}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "red-genealogia.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const flattenTree = (node) => {
    const result = [node];
    if (node.children) {
      node.children.forEach(child => result.push(...flattenTree(child)));
    }
    return result;
  };

  const handleViewMember = (memberId) => {
    navigate(`/admin/miembros?view=${memberId}`);
  };


  const toggleNode = (nodeId) => {
    setExpandedNodes(prev => 
      prev.includes(nodeId) 
        ? prev.filter(id => id !== nodeId)
        : [...prev, nodeId]
    );
  };

  const renderTreeNode = (node, depth = 0) => {
    const isExpanded = expandedNodes.includes(node.id);
    const hasChildren = node.children && node.children.length > 0;

    return (
      <div key={node.id} className="select-none">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors ${
            depth === 0 ? 'bg-[#1e3a5f]/5' : ''
          }`}
          style={{ marginLeft: `${depth * 24}px` }}
          onClick={() => hasChildren && toggleNode(node.id)}
        >
          {hasChildren ? (
            <button className="w-6 h-6 flex items-center justify-center rounded hover:bg-gray-200">
              {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </button>
          ) : (
            <div className="w-6 h-6" />
          )}
          
          <div className="w-10 h-10 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
            {node.name.charAt(0)}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-900">{node.name}</span>
              {node.level === 0 && (
                <span className="px-2 py-0.5 bg-[#d4af37] text-white text-xs rounded-full">Fundador</span>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Building2 size={12} />
              <span>{node.company}</span>
            </div>
          </div>
          
          <div className="text-right">
            <p className="text-sm font-medium text-[#1e3a5f]">{node.referrals} referidos</p>
            <p className="text-xs text-gray-400">Nivel {node.level + 1}</p>
          </div>
          
          <button 
            onClick={(e) => { e.stopPropagation(); handleViewMember(node.id); }}
            className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
            title="Ver perfil"
          >
            <Eye size={16} className="text-gray-400" />
          </button>
        </motion.div>
        
        {isExpanded && hasChildren && (
          <div className="border-l-2 border-gray-200 ml-6">
            {node.children.map(child => renderTreeNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Red & Genealogía</h1>
          <p className="text-gray-500">Visualiza la estructura de referidos de la comunidad</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('tree')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                viewMode === 'tree' ? 'bg-white text-[#1e3a5f] shadow-sm' : 'text-gray-500'
              }`}
            >
              Árbol
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                viewMode === 'list' ? 'bg-white text-[#1e3a5f] shadow-sm' : 'text-gray-500'
              }`}
            >
              Lista
            </button>
          </div>
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1e3a5f] rounded-lg hover:bg-[#152a45] transition-colors"
          >
            <Download size={16} />
            Exportar
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {networkStats.map((stat, index) => (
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

      {/* Search */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar miembro en la red..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
          />
        </div>
      </div>

      {/* Network Tree */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl border border-gray-200 p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-bold text-lg text-[#1e3a5f]">Estructura de la Red</h2>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#1e3a5f]" />
              <span>Fundador</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#d4af37]" />
              <span>Premium</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-400" />
              <span>Miembro</span>
            </div>
          </div>
        </div>

        <div className="space-y-1">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-8 h-8 border-4 border-[#1e3a5f] border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : networkTree.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Network size={48} className="mx-auto mb-4 text-gray-300" />
              <p>No hay datos de red disponibles</p>
            </div>
          ) : (
            networkTree.map(node => renderTreeNode(node))
          )}
        </div>
      </motion.div>

      {/* Top Referrers */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl border border-gray-200"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="font-bold text-lg text-[#1e3a5f]">Top Referidores del Mes</h2>
          <button 
            onClick={() => navigate('/admin/miembros')}
            className="text-sm text-[#d4af37] hover:underline font-medium"
          >
            Ver todos →
          </button>
        </div>
        <div className="divide-y divide-gray-100">
          {topReferrers.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No hay referidores este mes
            </div>
          ) : (
            topReferrers.slice(0, 5).map((referrer, index) => (
              <div key={referrer.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
                <div className="flex items-center gap-4">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    index === 0 ? 'bg-yellow-100 text-yellow-700' :
                    index === 1 ? 'bg-gray-100 text-gray-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {index + 1}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white font-bold">
                    {referrer.initials || referrer.name?.charAt(0) || '?'}
                  </div>
                  <span className="font-medium text-gray-900">{referrer.name}</span>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="font-medium text-[#1e3a5f]">{referrer.referral_count} referidos</p>
                    <p className="text-sm text-green-600">${referrer.total_bonus || 0} en bonos</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}
