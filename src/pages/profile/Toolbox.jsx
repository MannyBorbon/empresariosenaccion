import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAuth } from '../../context/AuthContext';
import { toolboxAPI, pointsAPI, filesAPI } from '../../services/api';
import {
  Palette,
  Globe,
  Megaphone,
  FileText,
  Image,
  Video,
  Mail,
  Calendar,
  Users,
  Printer,
  PenTool,
  Layout,
  Share2,
  QrCode,
  Presentation,
  BookOpen,
  Sparkles,
  Clock,
  CheckCircle,
  ArrowRight,
  Star,
  Zap,
  Gift,
  CreditCard,
  Phone,
  MessageSquare,
  TrendingUp,
  Target,
  Camera,
  Mic,
  Film,
  Package,
  Truck,
  ShoppingBag,
  Receipt,
  FileSpreadsheet,
  Calculator,
  Loader2,
  Upload,
  X
} from 'lucide-react';

// Fallback icons map since API won't return component references
const iconMap = {
  Palette, Globe, Megaphone, FileText, Image, Video, Mail, Calendar, Users, Printer,
  PenTool, Layout, Share2, QrCode, Presentation, BookOpen, Sparkles, Clock, CheckCircle,
  Star, Zap, Gift, CreditCard, Phone, MessageSquare, TrendingUp, Target, Camera, Mic,
  Film, Package, Truck, ShoppingBag, Receipt, FileSpreadsheet, Calculator
};

// Los 3 Pilares de un Negocio Digital (Static definition for UI organization)
const pillars = [
  { 
    id: 'identity', 
    name: 'Identidad', 
    subtitle: 'Los Cimientos',
    description: 'Que el cliente confíe en que tu negocio es real y profesional.',
    icon: Palette,
    color: 'from-amber-500 to-amber-600',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/30',
    textColor: 'text-amber-600',
  },
  { 
    id: 'visibility', 
    name: 'Visibilidad', 
    subtitle: 'Atraer Clientes',
    description: 'Que la gente te encuentre cuando busque lo que ofreces.',
    icon: Globe,
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    textColor: 'text-blue-600',
  },
  { 
    id: 'social', 
    name: 'Redes Sociales', 
    subtitle: 'Conectar y Vender',
    description: 'Crea contenido, interactúa y haz crecer tu comunidad.',
    icon: Share2,
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
    textColor: 'text-emerald-600',
  },
];

const MEMBER_DISCOUNT_PERCENTAGE = 0.15; // 15% default member discount
const POINTS_EXCHANGE_RATE = 0.01; // 1 point = $0.01 USD discount

export default function Toolbox() {
  const { user } = useAuth();
  const [activePillar, setActivePillar] = useState('all');
  const [services, setServices] = useState([]);
  const [points, setPoints] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);
  const [showQuickForm, setShowQuickForm] = useState(false);
  
  // Form State
  const [details, setDetails] = useState('');
  const [urgency, setUrgency] = useState('normal');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [usePoints, setUsePoints] = useState(false);
  const [pointsToUse, setPointsToUse] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [servicesData, pointsData] = await Promise.all([
        toolboxAPI.getServices(),
        pointsAPI.getBalance()
      ]);

      // Combine official and community services
      // For now, handling the structure returned by API
      const combined = [
        ...(servicesData.official || []).map(s => ({ ...s, type: 'official', pillar: s.category || 'identity' })),
        ...(servicesData.community || []).map(s => ({ ...s, type: 'community', pillar: s.category || 'identity' }))
      ];
      
      // If API returns empty, we could fallback to static data here, but let's assume API works or returns empty array
      setServices(combined.length > 0 ? combined : []); 
      setPoints(pointsData.points || 0);
    } catch (error) {
      console.error("Error loading toolbox data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleServiceClick = (service) => {
    setSelectedService(service);
    setUsePoints(false);
    setPointsToUse(0);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(prev => [...prev, ...files]);
  };

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
        // 1. Upload files if any
        let fileUrls = [];
        if (selectedFiles.length > 0) {
             for (const file of selectedFiles) {
                const res = await filesAPI.upload(file);
                fileUrls.push(res.url);
             }
        }

        // 2. Calculate Final Price
        const basePrice = parseFloat(selectedService.base_price || selectedService.regularPrice || 0);
        const memberPrice = selectedService.member_price ? parseFloat(selectedService.member_price) : basePrice * (1 - MEMBER_DISCOUNT_PERCENTAGE);
        const pointsDiscount = usePoints ? pointsToUse * POINTS_EXCHANGE_RATE : 0;
        const finalPrice = Math.max(0, memberPrice - pointsDiscount);

        // 3. Submit Request
        const requestData = {
            service_id: selectedService.id,
            details: details + (fileUrls.length > 0 ? `\n\nArchivos adjuntos: ${fileUrls.join(', ')}` : ''),
            amount: finalPrice,
            points_used: usePoints ? pointsToUse : 0,
            urgency
        };

        await toolboxAPI.requestService(requestData);
        
        alert("¡Solicitud enviada con éxito!");
        setShowQuickForm(false);
        setSelectedService(null);
        setDetails('');
        setSelectedFiles([]);
        setPointsToUse(0);
        
        // Refresh points balance
        const pData = await pointsAPI.getBalance();
        setPoints(pData.points || 0);

    } catch (error) {
        console.error("Error submitting request:", error);
        alert("Hubo un error al procesar tu solicitud.");
    } finally {
        setIsSubmitting(false);
    }
  };

  // Filter Logic
  const filteredServices = activePillar === 'all' 
    ? services 
    : services.filter(s => s.pillar === activePillar || s.category === activePillar);

  // Helper to get icon
  const getIcon = (iconName) => {
      const Icon = iconMap[iconName] || Package;
      return <Icon size={24} />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="ml-[280px]">
        <DashboardHeader 
          title="Toolbox" 
          subtitle="Herramientas y servicios profesionales para tu crecimiento"
        />

        <main className="p-6">
          {/* Quick Stats */}
          <div className="grid sm:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                  <CheckCircle size={20} className="text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#1e3a5f]">0</p>
                  <p className="text-xs text-gray-400">Completados</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Clock size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#1e3a5f]">0</p>
                  <p className="text-xs text-gray-400">En progreso</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                  <Star size={20} className="text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#1e3a5f]">15%</p>
                  <p className="text-xs text-gray-400">Descuento miembro</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                  <Gift size={20} className="text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#1e3a5f]">{points}</p>
                  <p className="text-xs text-gray-400">Puntos disponibles</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pillars Navigation */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[#1e3a5f]">Explora por Categoría</h2>
              {activePillar !== 'all' && (
                <button
                  onClick={() => setActivePillar('all')}
                  className="text-sm text-[#d4af37] hover:underline"
                >
                  Ver todos →
                </button>
              )}
            </div>
            
            <div className="grid md:grid-cols-3 gap-4">
              {pillars.map((pillar) => {
                const isActive = activePillar === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    onClick={() => setActivePillar(isActive ? 'all' : pillar.id)}
                    className={`p-5 rounded-2xl text-left transition-all border ${
                      isActive
                        ? 'bg-white border-[#d4af37] shadow-md ring-1 ring-[#d4af37]'
                        : 'bg-white border-gray-100 hover:border-[#d4af37]/50 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillar.color} flex items-center justify-center text-white`}>
                        <pillar.icon size={24} />
                      </div>
                    </div>
                    <h3 className={`font-bold text-lg mb-1 text-[#1e3a5f]`}>
                      {pillar.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {pillar.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Services Grid */}
          {isLoading ? (
             <div className="flex justify-center py-12">
                <Loader2 size={40} className="text-[#d4af37] animate-spin" />
             </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {filteredServices.length === 0 && (
                    <div className="col-span-full text-center py-12 bg-white rounded-xl border border-gray-100">
                        <p className="text-gray-500">No hay servicios disponibles en esta categoría.</p>
                    </div>
                )}
                {filteredServices.map((service, index) => {
                const basePrice = parseFloat(service.base_price || service.regularPrice || 0);
                const memberPrice = service.member_price ? parseFloat(service.member_price) : Math.round(basePrice * (1 - MEMBER_DISCOUNT_PERCENTAGE));
                const pillar = pillars.find(p => p.id === service.pillar) || pillars[0];
                const Icon = service.icon ? iconMap[service.icon] : Package;

                return (
                    <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:border-[#d4af37]/30 transition-all group cursor-pointer flex flex-col"
                    onClick={() => handleServiceClick(service)}
                    >
                        <div className="p-6 flex-1">
                            <div className="flex items-start justify-between mb-4">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillar.color} flex items-center justify-center text-white shadow-sm`}>
                                    <Icon size={24} />
                                </div>
                                {service.type === 'community' && (
                                    <span className="px-2 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium">
                                        Comunidad
                                    </span>
                                )}
                            </div>
                            <h3 className="font-bold text-[#1e3a5f] text-lg mb-2">{service.name}</h3>
                            <p className="text-gray-500 text-sm line-clamp-2 mb-4">{service.description}</p>
                            
                            {service.provider_name && (
                                <div className="flex items-center gap-2 mb-4">
                                    <div className="w-6 h-6 rounded-full bg-gray-200 overflow-hidden">
                                        {service.provider_avatar && <img src={service.provider_avatar} className="w-full h-full object-cover" />}
                                    </div>
                                    <span className="text-xs text-gray-500">por {service.provider_name}</span>
                                </div>
                            )}
                        </div>
                        
                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                            <div>
                                <p className="text-xs text-gray-400 line-through">${basePrice}</p>
                                <p className="text-lg font-bold text-[#1e3a5f]">${memberPrice}</p>
                            </div>
                            <button className="w-8 h-8 rounded-full bg-[#1e3a5f] text-white flex items-center justify-center group-hover:bg-[#d4af37] transition-colors">
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    </motion.div>
                );
                })}
            </div>
          )}
        </main>
      </div>

      {/* Service Detail & Request Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => {
                if(!isSubmitting) {
                    setSelectedService(null);
                    setShowQuickForm(false);
                }
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col h-full max-h-[90vh]">
                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex justify-between items-start sticky top-0 bg-white z-10">
                    <div className="flex items-center gap-4">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1e3a5f] to-[#2d5a8f] flex items-center justify-center text-white`}>
                            {selectedService.icon ? getIcon(selectedService.icon) : <Package size={32} />}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-[#1e3a5f]">{selectedService.name}</h2>
                            <p className="text-gray-500">{selectedService.category || 'Servicio'}</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => setSelectedService(null)}
                        className="p-2 hover:bg-gray-100 rounded-full text-gray-400"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6 overflow-y-auto">
                    {!showQuickForm ? (
                        <div className="space-y-6">
                            <div className="prose text-gray-600">
                                <p className="text-lg">{selectedService.description}</p>
                            </div>

                            {/* Price Breakdown */}
                            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                                <h3 className="font-bold text-[#1e3a5f] mb-4">Desglose de Precio</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-gray-500">
                                        <span>Precio Regular</span>
                                        <span className="line-through">${selectedService.base_price || selectedService.regularPrice}</span>
                                    </div>
                                    <div className="flex justify-between text-[#1e3a5f] font-medium">
                                        <span>Precio Miembro</span>
                                        <span>${selectedService.member_price || (selectedService.regularPrice * (1 - MEMBER_DISCOUNT_PERCENTAGE)).toFixed(2)}</span>
                                    </div>
                                    {points > 0 && (
                                        <div className="pt-3 border-t border-gray-200 mt-3">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Sparkles size={16} className="text-[#d4af37]" />
                                                <span className="text-sm font-medium text-[#1e3a5f]">Canjear Puntos</span>
                                            </div>
                                            <p className="text-xs text-gray-500 mb-2">Tienes {points} puntos (${(points * POINTS_EXCHANGE_RATE).toFixed(2)} de descuento)</p>
                                            
                                            <label className="flex items-center gap-2 cursor-pointer">
                                                <input 
                                                    type="checkbox" 
                                                    checked={usePoints}
                                                    onChange={(e) => {
                                                        setUsePoints(e.target.checked);
                                                        setPointsToUse(e.target.checked ? points : 0);
                                                    }}
                                                    className="rounded text-[#1e3a5f] focus:ring-[#1e3a5f]"
                                                />
                                                <span className="text-sm text-gray-700">Usar mis puntos para descuento extra</span>
                                            </label>

                                            {usePoints && (
                                                <div className="mt-2 flex justify-between text-green-600 font-medium bg-green-50 p-2 rounded-lg">
                                                    <span>Descuento por puntos</span>
                                                    <span>-${(points * POINTS_EXCHANGE_RATE).toFixed(2)}</span>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <button
                                onClick={() => setShowQuickForm(true)}
                                className="w-full py-3 bg-[#1e3a5f] text-white rounded-xl font-bold hover:bg-[#152a45] transition-colors flex items-center justify-center gap-2"
                            >
                                <CreditCard size={20} />
                                Solicitar Servicio
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleRequestSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Detalles de tu solicitud
                                </label>
                                <textarea
                                    value={details}
                                    onChange={(e) => setDetails(e.target.value)}
                                    required
                                    rows={4}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent resize-none"
                                    placeholder="Describe lo que necesitas..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Urgencia
                                </label>
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { id: 'normal', label: 'Normal' },
                                        { id: 'urgent', label: 'Urgente (+25%)' },
                                        { id: 'express', label: 'Express (+50%)' }
                                    ].map(opt => (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            onClick={() => setUrgency(opt.id)}
                                            className={`py-2 px-3 rounded-lg text-sm font-medium border transition-all ${
                                                urgency === opt.id 
                                                ? 'border-[#1e3a5f] bg-[#1e3a5f]/5 text-[#1e3a5f]' 
                                                : 'border-gray-200 text-gray-600 hover:border-gray-300'
                                            }`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Archivos adjuntos
                                </label>
                                <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-[#1e3a5f]/50 transition-colors">
                                    <input 
                                        type="file" 
                                        multiple 
                                        onChange={handleFileSelect} 
                                        className="hidden" 
                                        id="file-upload"
                                    />
                                    <label htmlFor="file-upload" className="cursor-pointer">
                                        <Upload size={24} className="mx-auto text-gray-400 mb-2" />
                                        <p className="text-sm text-gray-600">Click para subir archivos</p>
                                    </label>
                                    {selectedFiles.length > 0 && (
                                        <div className="mt-4 text-left space-y-2">
                                            {selectedFiles.map((file, i) => (
                                                <div key={i} className="text-xs text-gray-500 flex items-center gap-2">
                                                    <FileText size={12} />
                                                    {file.name}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            {/* Summary before submit */}
                            <div className="bg-[#1e3a5f]/5 p-4 rounded-xl">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-gray-600">Total a pagar estimado:</span>
                                    <span className="text-xl font-bold text-[#1e3a5f]">
                                        ${Math.max(0, 
                                            (selectedService.member_price || (selectedService.regularPrice * (1 - MEMBER_DISCOUNT_PERCENTAGE))) 
                                            - (usePoints ? pointsToUse * POINTS_EXCHANGE_RATE : 0)
                                         ).toFixed(2)}
                                    </span>
                                </div>
                                {usePoints && (
                                    <p className="text-xs text-green-600 flex items-center gap-1">
                                        <CheckCircle size={10} />
                                        Aplicando descuento por puntos
                                    </p>
                                )}
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowQuickForm(false)}
                                    disabled={isSubmitting}
                                    className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                                >
                                    Atrás
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex-1 py-3 bg-[#1e3a5f] text-white rounded-xl font-bold hover:bg-[#152a45] transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : 'Confirmar Solicitud'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
