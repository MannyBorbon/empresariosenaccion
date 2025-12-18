import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  Search,
  Download,
  Briefcase,
  Users,
  TrendingUp,
  Clock,
  Filter,
  Loader2,
  Percent,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

export default function Commissions() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('this_month');
  const [stats, setStats] = useState({ totalCommissions: 0, pendingCommissions: 0, providersWithCommission: 0, avgRate: 0 });
  const [commissions, setCommissions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('ea_token');
      
      const response = await fetch(`${API_BASE}/admin/commissions.php`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setStats(data.stats || {});
        setCommissions(data.commissions || []);
      }
    } catch (error) {
      console.error('Error loading data:', error);
      setStats({ totalCommissions: 0, pendingCommissions: 0, providersWithCommission: 0, avgRate: 10 });
      setCommissions([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Proveedor,Servicio,Cliente,Comision,Tasa,Estado\n"
      + commissions.map(c => `${c.provider_name},${c.service_name},${c.client_name},${c.amount},${c.rate}%,${c.status}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `comisiones-${selectedPeriod}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleEditStructure = () => {
    alert('Funcionalidad de editar estructura de comisiones pr\u00f3ximamente disponible');
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(amount || 0);
  };

  const statCards = [
    { label: 'Comisiones Totales', value: formatCurrency(stats.totalCommissions), change: 'Total cobrado', icon: DollarSign, color: 'bg-green-500' },
    { label: 'Comisiones Pendientes', value: formatCurrency(stats.pendingCommissions), change: 'Por cobrar', icon: Clock, color: 'bg-yellow-500' },
    { label: 'Proveedores', value: stats.providersWithCommission || 0, change: 'Con comision', icon: Users, color: 'bg-blue-500' },
    { label: 'Tasa Promedio', value: `${stats.avgRate || 10}%`, change: 'del servicio', icon: Percent, color: 'bg-purple-500' },
  ];

  const commissionRules = [
    { type: 'Servicios Toolbox', percentage: '10%', description: 'Comision por cada servicio contratado en la Caja de Herramientas' },
    { type: 'Servicios Premium', percentage: '15%', description: 'Comision por servicios destacados o premium' },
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
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Comisiones</h1>
          <p className="text-gray-500">Comisiones por uso de la Caja de Herramientas</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
          >
            <option value="this_month">Este Mes</option>
            <option value="last_month">Mes Anterior</option>
            <option value="this_quarter">Este Trimestre</option>
            <option value="this_year">Este Año</option>
          </select>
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
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-4 border border-gray-200"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon size={20} className="text-white" />
              </div>
              <span className="text-xs font-medium text-gray-500">
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-[#1e3a5f]">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Commissions Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white rounded-xl border border-gray-200"
        >
          <div className="p-4 border-b border-gray-100">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar por miembro..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50">
                <Filter size={16} />
                Filtros
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            {commissions.length === 0 ? (
              <div className="p-8 text-center">
                <Briefcase size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No hay comisiones registradas</h3>
                <p className="text-gray-500 text-sm">Las comisiones apareceran cuando los miembros usen servicios de la Caja de Herramientas</p>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                    <th className="px-6 py-4 font-medium">Proveedor</th>
                    <th className="px-6 py-4 font-medium">Servicio</th>
                    <th className="px-6 py-4 font-medium">Cliente</th>
                    <th className="px-6 py-4 font-medium">Comision</th>
                    <th className="px-6 py-4 font-medium">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {commissions.map((commission) => (
                    <tr key={commission.id} className="text-sm hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#1e3a5f] flex items-center justify-center text-white text-xs font-bold">
                            {commission.provider_name?.charAt(0) || 'P'}
                          </div>
                          <span className="font-medium text-gray-900">{commission.provider_name || 'Proveedor'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                          {commission.service_name || 'Servicio'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500">{commission.client_name || 'Cliente'}</td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-[#1e3a5f]">{formatCurrency(commission.amount)}</p>
                          <p className="text-xs text-gray-400">{commission.rate || 10}%</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          commission.status === 'paid' 
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {commission.status === 'paid' ? 'Pagado' : 'Pendiente'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {commissions.length > 0 && (
            <div className="flex items-center justify-between p-4 border-t border-gray-100">
              <p className="text-sm text-gray-500">Mostrando {commissions.length} comisiones</p>
            </div>
          )}
        </motion.div>

        {/* Commission Rules */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl border border-gray-200"
        >
          <div className="p-6 border-b border-gray-100">
            <h2 className="font-bold text-lg text-[#1e3a5f]">Estructura de Comisiones</h2>
            <p className="text-sm text-gray-500 mt-1">Porcentajes actuales del programa</p>
          </div>
          <div className="p-4 space-y-4">
            {commissionRules.map((rule, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{rule.type}</span>
                  <span className="text-lg font-bold text-[#d4af37]">{rule.percentage}</span>
                </div>
                <p className="text-sm text-gray-500">{rule.description}</p>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-100">
            <p className="text-xs text-gray-500 text-center">
              Las comisiones se calculan automaticamente cuando un miembro contrata un servicio
            </p>
          </div>
          <div className="p-4 border-t border-gray-100">
            <button 
              onClick={handleEditStructure}
              className="w-full py-2 text-sm font-medium text-[#1e3a5f] border border-[#1e3a5f] rounded-lg hover:bg-[#1e3a5f] hover:text-white transition-colors"
            >
              Editar Estructura
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
