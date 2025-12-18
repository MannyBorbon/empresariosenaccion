import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Calendar,
  DollarSign,
  Eye,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Filter,
  RefreshCw,
  Loader2,
} from 'lucide-react';

const timeRanges = [
  { label: 'Últimos 7 días', value: '7d' },
  { label: 'Últimos 30 días', value: '30d' },
  { label: 'Últimos 90 días', value: '90d' },
  { label: 'Este año', value: 'year' },
];

const API_BASE = import.meta.env.VITE_API_URL || 'https://albormockups.com/api';

export default function Analytics() {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState('30d');
  const [isLoading, setIsLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState({
    metrics: { activeUsers: 0, activeUsersChange: 0, eventsCount: 0, totalRevenue: 0, retentionRate: 0 },
    activity: { newRegistrations: 0, eventAttendance: 0, toolboxUsage: 0, activeReferrals: 0 },
    monthlyData: [],
    topMembers: []
  });

  useEffect(() => {
    loadAnalytics();
  }, [timeRange]);

  const loadAnalytics = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('ea_token');
      const response = await fetch(`${API_BASE}/admin/analytics.php?range=${timeRange}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setAnalyticsData({
          metrics: data.metrics || {},
          activity: data.activity || {},
          monthlyData: data.monthlyData || [],
          topMembers: data.topMembers || []
        });
      }
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(amount || 0);
  };

  const formatChange = (value) => {
    if (value === 0) return '0%';
    return value > 0 ? `+${value}%` : `${value}%`;
  };

  const metrics = [
    {
      title: 'Usuarios Activos',
      value: analyticsData.metrics.activeUsers?.toLocaleString() || '0',
      change: formatChange(analyticsData.metrics.activeUsersChange || 0),
      trend: (analyticsData.metrics.activeUsersChange || 0) >= 0 ? 'up' : 'down',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Eventos Realizados',
      value: analyticsData.metrics.eventsCount || 0,
      change: '-',
      trend: 'up',
      icon: Calendar,
      color: 'bg-purple-500',
    },
    {
      title: 'Ingresos Totales',
      value: formatCurrency(analyticsData.metrics.totalRevenue),
      change: '-',
      trend: 'up',
      icon: DollarSign,
      color: 'bg-green-500',
    },
    {
      title: 'Tasa de Retención',
      value: `${analyticsData.metrics.retentionRate || 0}%`,
      change: '-',
      trend: (analyticsData.metrics.retentionRate || 0) >= 50 ? 'up' : 'down',
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ];

  const topMembers = analyticsData.topMembers || [];
  const monthlyData = analyticsData.monthlyData || [];

  const handleExport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      timeRange,
      metrics: analyticsData.metrics,
      monthlyData,
      topMembers,
    };
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `analiticas-${timeRange}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const maxRevenue = monthlyData.length > 0 ? Math.max(...monthlyData.map(d => d.revenue || 0)) : 1;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Analíticas</h1>
          <p className="text-gray-500">Métricas y estadísticas de la plataforma</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
          >
            {timeRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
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

      {/* Metrics Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 ${metric.color} rounded-xl flex items-center justify-center`}>
                <metric.icon size={24} className="text-white" />
              </div>
              <div className={`flex items-center gap-1 text-sm font-medium ${
                metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {metric.trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                {metric.change}
              </div>
            </div>
            <p className="text-gray-500 text-sm mb-1">{metric.title}</p>
            <p className="text-2xl font-bold text-[#1e3a5f]">{metric.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-lg text-[#1e3a5f]">Ingresos Mensuales</h2>
            <BarChart3 size={20} className="text-gray-400" />
          </div>
          <div className="flex items-end justify-between h-48 gap-2">
            {monthlyData.map((data, index) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-gray-100 rounded-t-lg relative" style={{ height: '160px' }}>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.revenue / maxRevenue) * 100}%` }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="absolute bottom-0 w-full bg-gradient-to-t from-[#1e3a5f] to-[#2d5a8f] rounded-t-lg"
                  />
                </div>
                <span className="text-xs text-gray-500">{data.month}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Activity Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-lg text-[#1e3a5f]">Actividad de Miembros</h2>
            <TrendingUp size={20} className="text-gray-400" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Nuevos registros</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${analyticsData.activity.newRegistrations || 0}%` }} />
                </div>
                <span className="text-sm font-medium text-gray-900">{analyticsData.activity.newRegistrations || 0}%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Asistencia a eventos</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: `${analyticsData.activity.eventAttendance || 0}%` }} />
                </div>
                <span className="text-sm font-medium text-gray-900">{analyticsData.activity.eventAttendance || 0}%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Uso del Toolbox</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: `${analyticsData.activity.toolboxUsage || 0}%` }} />
                </div>
                <span className="text-sm font-medium text-gray-900">{analyticsData.activity.toolboxUsage || 0}%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Referidos activos</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 rounded-full" style={{ width: `${analyticsData.activity.activeReferrals || 0}%` }} />
                </div>
                <span className="text-sm font-medium text-gray-900">{analyticsData.activity.activeReferrals || 0}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Top Members Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-xl border border-gray-200"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="font-bold text-lg text-[#1e3a5f]">Top Miembros por Rendimiento</h2>
          <button 
            onClick={() => navigate('/admin/miembros')}
            className="text-sm text-[#d4af37] hover:underline font-medium"
          >
            Ver todos →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="px-6 py-4 font-medium">#</th>
                <th className="px-6 py-4 font-medium">Miembro</th>
                <th className="px-6 py-4 font-medium">Empresa</th>
                <th className="px-6 py-4 font-medium">Referidos</th>
                <th className="px-6 py-4 font-medium">Ingresos Generados</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {topMembers.map((member, index) => (
                <tr key={member.name} className="text-sm hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      index === 0 ? 'bg-yellow-100 text-yellow-700' :
                      index === 1 ? 'bg-gray-100 text-gray-700' :
                      index === 2 ? 'bg-orange-100 text-orange-700' :
                      'bg-gray-50 text-gray-500'
                    }`}>
                      {index + 1}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{member.name}</td>
                  <td className="px-6 py-4 text-gray-500">{member.company}</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {member.referrals} referidos
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-green-600">{member.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
