import { useState } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAuth } from '../../context/AuthContext';
import {
  Globe,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Palette,
  Layout,
  ShoppingCart,
  FileText,
  Image,
  MessageSquare,
  Calendar,
  Send,
  Sparkles,
  Check,
} from 'lucide-react';

const websiteTypes = [
  {
    id: 'landing',
    icon: Layout,
    title: 'Landing Page',
    description: 'Página única para promocionar tu servicio o producto',
    price: '$499',
    features: ['1 página', 'Diseño responsive', 'Formulario de contacto', 'SEO básico'],
  },
  {
    id: 'business',
    icon: FileText,
    title: 'Sitio Empresarial',
    description: 'Sitio web completo para tu empresa',
    price: '$999',
    features: ['5-10 páginas', 'Blog integrado', 'Galería de fotos', 'SEO avanzado', 'Analytics'],
    popular: true,
  },
  {
    id: 'ecommerce',
    icon: ShoppingCart,
    title: 'Tienda Online',
    description: 'Vende tus productos en línea',
    price: '$1,999',
    features: ['Catálogo ilimitado', 'Carrito de compras', 'Pagos en línea', 'Inventario', 'Envíos'],
  },
  {
    id: 'custom',
    icon: Sparkles,
    title: 'Personalizado',
    description: 'Solución a la medida de tus necesidades',
    price: 'Cotización',
    features: ['Funcionalidades custom', 'Integraciones', 'Soporte premium', 'Mantenimiento'],
  },
];

const colorSchemes = [
  { id: 'blue', name: 'Azul Profesional', colors: ['#1a237e', '#3f51b5', '#e8eaf6'] },
  { id: 'gold', name: 'Dorado Elegante', colors: ['#d4a574', '#c9a227', '#fef9c3'] },
  { id: 'green', name: 'Verde Natural', colors: ['#1b5e20', '#4caf50', '#e8f5e9'] },
  { id: 'red', name: 'Rojo Energético', colors: ['#b71c1c', '#f44336', '#ffebee'] },
  { id: 'purple', name: 'Púrpura Creativo', colors: ['#4a148c', '#9c27b0', '#f3e5f5'] },
  { id: 'dark', name: 'Oscuro Moderno', colors: ['#0f172a', '#1e293b', '#f8fafc'] },
];

const steps = [
  { id: 1, title: 'Tipo de Sitio', icon: Layout },
  { id: 2, title: 'Estilo', icon: Palette },
  { id: 3, title: 'Detalles', icon: FileText },
  { id: 4, title: 'Confirmar', icon: CheckCircle },
];

export default function WebsiteRequest() {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    websiteType: '',
    colorScheme: '',
    businessName: user?.company || '',
    businessDescription: '',
    targetAudience: '',
    competitors: '',
    features: [],
    timeline: '',
    budget: '',
    additionalNotes: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const additionalFeatures = [
    'Blog', 'Galería de fotos', 'Testimonios', 'Chat en vivo', 
    'Reservaciones', 'Newsletter', 'Mapa de ubicación', 'Redes sociales',
    'Videos', 'FAQ', 'Portafolio', 'Equipo'
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-dark-950">
        <Sidebar isAdmin={false} />
        <div className="ml-[280px]">
          <DashboardHeader title="Solicitar Website" subtitle="Obtén tu sitio web profesional" />
          <main className="p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-lg mx-auto glass-card p-8 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-green-500" />
              </div>
              <h2 className="font-heading font-bold text-2xl text-white mb-2">
                ¡Solicitud Enviada!
              </h2>
              <p className="text-gray-400 mb-6">
                Hemos recibido tu solicitud. Nuestro equipo te contactará en las próximas 24-48 horas 
                para discutir los detalles de tu proyecto.
              </p>
              <div className="p-4 rounded-xl bg-white/5 text-left mb-6">
                <p className="text-sm text-gray-400 mb-2">Resumen de tu solicitud:</p>
                <p className="text-white font-medium">
                  {websiteTypes.find(t => t.id === formData.websiteType)?.title}
                </p>
                <p className="text-gold-500">
                  {websiteTypes.find(t => t.id === formData.websiteType)?.price}
                </p>
              </div>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setCurrentStep(1);
                  setFormData({
                    websiteType: '',
                    colorScheme: '',
                    businessName: user?.company || '',
                    businessDescription: '',
                    targetAudience: '',
                    competitors: '',
                    features: [],
                    timeline: '',
                    budget: '',
                    additionalNotes: '',
                  });
                }}
                className="btn-primary"
              >
                Nueva Solicitud
              </button>
            </motion.div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-950">
      <Sidebar isAdmin={false} />
      
      <div className="ml-[280px]">
        <DashboardHeader 
          title="Solicitar Website" 
          subtitle="Obtén tu sitio web profesional"
        />

        <main className="p-6">
          {/* Progress Steps */}
          <div className="max-w-3xl mx-auto mb-8">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center gap-2 ${
                    currentStep >= step.id ? 'text-gold-500' : 'text-gray-500'
                  }`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      currentStep >= step.id 
                        ? 'bg-gold-500 text-dark-950' 
                        : 'bg-white/5 text-gray-500'
                    }`}>
                      {currentStep > step.id ? <Check size={20} /> : <step.icon size={20} />}
                    </div>
                    <span className="hidden sm:block font-medium text-sm">{step.title}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-12 sm:w-24 h-0.5 mx-2 ${
                      currentStep > step.id ? 'bg-gold-500' : 'bg-white/10'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-4xl mx-auto"
          >
            {/* Step 1: Website Type */}
            {currentStep === 1 && (
              <div className="glass-card p-8">
                <h2 className="font-heading font-bold text-xl text-white mb-2">
                  ¿Qué tipo de sitio web necesitas?
                </h2>
                <p className="text-gray-400 mb-6">
                  Selecciona la opción que mejor se adapte a tus necesidades
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {websiteTypes.map((type) => (
                    <motion.button
                      key={type.id}
                      onClick={() => setFormData({ ...formData, websiteType: type.id })}
                      className={`relative p-6 rounded-xl text-left transition-all ${
                        formData.websiteType === type.id
                          ? 'bg-gold-500/10 border-2 border-gold-500'
                          : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {type.popular && (
                        <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-gold-500 text-dark-950 text-xs font-bold">
                          Popular
                        </span>
                      )}
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                        formData.websiteType === type.id ? 'bg-gold-500 text-dark-950' : 'bg-white/10 text-white'
                      }`}>
                        <type.icon size={24} />
                      </div>
                      <h3 className="font-heading font-bold text-lg text-white mb-1">{type.title}</h3>
                      <p className="text-sm text-gray-400 mb-3">{type.description}</p>
                      <p className="font-heading font-bold text-xl text-gold-500 mb-3">{type.price}</p>
                      <ul className="space-y-1">
                        {type.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm text-gray-300">
                            <Check size={14} className="text-green-400" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Style */}
            {currentStep === 2 && (
              <div className="glass-card p-8">
                <h2 className="font-heading font-bold text-xl text-white mb-2">
                  Elige tu estilo
                </h2>
                <p className="text-gray-400 mb-6">
                  Selecciona el esquema de colores que prefieras
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  {colorSchemes.map((scheme) => (
                    <motion.button
                      key={scheme.id}
                      onClick={() => setFormData({ ...formData, colorScheme: scheme.id })}
                      className={`p-4 rounded-xl text-left transition-all ${
                        formData.colorScheme === scheme.id
                          ? 'bg-gold-500/10 border-2 border-gold-500'
                          : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex gap-2 mb-3">
                        {scheme.colors.map((color, i) => (
                          <div
                            key={i}
                            className="w-8 h-8 rounded-lg"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      <p className="font-medium text-white">{scheme.name}</p>
                    </motion.button>
                  ))}
                </div>

                <h3 className="font-heading font-semibold text-lg text-white mb-4">
                  Características adicionales
                </h3>
                <div className="flex flex-wrap gap-2">
                  {additionalFeatures.map((feature) => (
                    <button
                      key={feature}
                      onClick={() => {
                        const features = formData.features.includes(feature)
                          ? formData.features.filter(f => f !== feature)
                          : [...formData.features, feature];
                        setFormData({ ...formData, features });
                      }}
                      className={`px-4 py-2 rounded-full text-sm transition-all ${
                        formData.features.includes(feature)
                          ? 'bg-gold-500 text-dark-950 font-medium'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      {feature}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Details */}
            {currentStep === 3 && (
              <div className="glass-card p-8">
                <h2 className="font-heading font-bold text-xl text-white mb-2">
                  Cuéntanos más sobre tu negocio
                </h2>
                <p className="text-gray-400 mb-6">
                  Esta información nos ayudará a crear el sitio perfecto para ti
                </p>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Nombre del negocio
                    </label>
                    <input
                      type="text"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50"
                      placeholder="Tu empresa"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Descripción del negocio
                    </label>
                    <textarea
                      value={formData.businessDescription}
                      onChange={(e) => setFormData({ ...formData, businessDescription: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50 resize-none"
                      placeholder="¿A qué se dedica tu empresa?"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Público objetivo
                    </label>
                    <input
                      type="text"
                      value={formData.targetAudience}
                      onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50"
                      placeholder="¿Quiénes son tus clientes ideales?"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Tiempo estimado
                      </label>
                      <select
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold-500/50"
                      >
                        <option value="">Seleccionar</option>
                        <option value="asap">Lo antes posible</option>
                        <option value="1month">1 mes</option>
                        <option value="2months">2 meses</option>
                        <option value="flexible">Flexible</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Presupuesto
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold-500/50"
                      >
                        <option value="">Seleccionar</option>
                        <option value="500-1000">$500 - $1,000</option>
                        <option value="1000-2000">$1,000 - $2,000</option>
                        <option value="2000-5000">$2,000 - $5,000</option>
                        <option value="5000+">$5,000+</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Notas adicionales
                    </label>
                    <textarea
                      value={formData.additionalNotes}
                      onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50 resize-none"
                      placeholder="¿Algo más que debamos saber?"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Confirm */}
            {currentStep === 4 && (
              <div className="glass-card p-8">
                <h2 className="font-heading font-bold text-xl text-white mb-2">
                  Confirma tu solicitud
                </h2>
                <p className="text-gray-400 mb-6">
                  Revisa los detalles antes de enviar
                </p>
                
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-400 mb-1">Tipo de sitio</p>
                    <p className="font-heading font-semibold text-white">
                      {websiteTypes.find(t => t.id === formData.websiteType)?.title}
                    </p>
                    <p className="text-gold-500">
                      {websiteTypes.find(t => t.id === formData.websiteType)?.price}
                    </p>
                  </div>
                  
                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-400 mb-1">Esquema de colores</p>
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1">
                        {colorSchemes.find(s => s.id === formData.colorScheme)?.colors.map((color, i) => (
                          <div key={i} className="w-6 h-6 rounded" style={{ backgroundColor: color }} />
                        ))}
                      </div>
                      <p className="font-medium text-white">
                        {colorSchemes.find(s => s.id === formData.colorScheme)?.name}
                      </p>
                    </div>
                  </div>

                  {formData.features.length > 0 && (
                    <div className="p-4 rounded-xl bg-white/5">
                      <p className="text-sm text-gray-400 mb-2">Características adicionales</p>
                      <div className="flex flex-wrap gap-2">
                        {formData.features.map((feature) => (
                          <span key={feature} className="px-3 py-1 rounded-full bg-gold-500/20 text-gold-500 text-sm">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-400 mb-1">Negocio</p>
                    <p className="font-medium text-white">{formData.businessName}</p>
                    <p className="text-sm text-gray-400 mt-2">{formData.businessDescription}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={handleBack}
                disabled={currentStep === 1}
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowLeft size={18} />
                Atrás
              </button>
              
              {currentStep < 4 ? (
                <motion.button
                  onClick={handleNext}
                  disabled={
                    (currentStep === 1 && !formData.websiteType) ||
                    (currentStep === 2 && !formData.colorScheme)
                  }
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Siguiente
                  <ArrowRight size={18} />
                </motion.button>
              ) : (
                <motion.button
                  onClick={handleSubmit}
                  className="btn-primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send size={18} />
                  Enviar Solicitud
                </motion.button>
              )}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
