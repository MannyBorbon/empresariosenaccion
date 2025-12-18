import { useState } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAuth } from '../../context/AuthContext';
import {
  Megaphone,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Target,
  TrendingUp,
  Users,
  Mail,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  Send,
  Check,
  DollarSign,
  Calendar,
  BarChart3,
  Zap,
  Star,
} from 'lucide-react';

const marketingServices = [
  {
    id: 'social',
    icon: Instagram,
    title: 'Redes Sociales',
    description: 'Gestión completa de tus redes sociales',
    price: 'Desde $299/mes',
    features: ['Contenido diario', 'Diseño de posts', 'Engagement', 'Reportes mensuales'],
  },
  {
    id: 'ads',
    icon: Target,
    title: 'Publicidad Digital',
    description: 'Campañas en Facebook, Instagram y Google',
    price: 'Desde $499/mes',
    features: ['Configuración de campañas', 'Optimización continua', 'Remarketing', 'A/B Testing'],
    popular: true,
  },
  {
    id: 'email',
    icon: Mail,
    title: 'Email Marketing',
    description: 'Campañas de email automatizadas',
    price: 'Desde $199/mes',
    features: ['Diseño de emails', 'Automatizaciones', 'Segmentación', 'Analytics'],
  },
  {
    id: 'content',
    icon: TrendingUp,
    title: 'Marketing de Contenido',
    description: 'Estrategia de contenido para tu marca',
    price: 'Desde $599/mes',
    features: ['Blog posts', 'Videos', 'Infografías', 'SEO'],
  },
  {
    id: 'branding',
    icon: Star,
    title: 'Branding',
    description: 'Desarrollo de identidad de marca',
    price: 'Desde $999',
    features: ['Logo', 'Guía de marca', 'Papelería', 'Redes sociales'],
  },
  {
    id: 'full',
    icon: Zap,
    title: 'Paquete Completo',
    description: 'Todo lo que necesitas para crecer',
    price: 'Desde $1,499/mes',
    features: ['Redes sociales', 'Publicidad', 'Email', 'Contenido', 'Reportes'],
  },
];

const platforms = [
  { id: 'facebook', icon: Facebook, name: 'Facebook' },
  { id: 'instagram', icon: Instagram, name: 'Instagram' },
  { id: 'linkedin', icon: Linkedin, name: 'LinkedIn' },
  { id: 'youtube', icon: Youtube, name: 'YouTube' },
  { id: 'google', icon: Target, name: 'Google Ads' },
  { id: 'email', icon: Mail, name: 'Email' },
];

const goals = [
  'Aumentar ventas',
  'Generar leads',
  'Aumentar seguidores',
  'Mejorar engagement',
  'Reconocimiento de marca',
  'Tráfico web',
  'Lanzar producto',
  'Promoción de evento',
];

const budgetRanges = [
  { id: 'starter', label: '$300 - $500/mes', value: '300-500' },
  { id: 'growth', label: '$500 - $1,000/mes', value: '500-1000' },
  { id: 'scale', label: '$1,000 - $2,500/mes', value: '1000-2500' },
  { id: 'enterprise', label: '$2,500+/mes', value: '2500+' },
];

const steps = [
  { id: 1, title: 'Servicio', icon: Megaphone },
  { id: 2, title: 'Objetivos', icon: Target },
  { id: 3, title: 'Detalles', icon: BarChart3 },
  { id: 4, title: 'Confirmar', icon: CheckCircle },
];

export default function MarketingRequest() {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    platforms: [],
    goals: [],
    budget: '',
    timeline: '',
    currentSituation: '',
    targetAudience: '',
    competitors: '',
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

  const togglePlatform = (platformId) => {
    const platforms = formData.platforms.includes(platformId)
      ? formData.platforms.filter(p => p !== platformId)
      : [...formData.platforms, platformId];
    setFormData({ ...formData, platforms });
  };

  const toggleGoal = (goal) => {
    const goals = formData.goals.includes(goal)
      ? formData.goals.filter(g => g !== goal)
      : [...formData.goals, goal];
    setFormData({ ...formData, goals });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-dark-950">
        <Sidebar isAdmin={false} />
        <div className="ml-[280px]">
          <DashboardHeader title="Marketing & Publicidad" subtitle="Impulsa tu negocio" />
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
                Un especialista en marketing te contactará pronto para discutir 
                tu estrategia personalizada.
              </p>
              <div className="p-4 rounded-xl bg-white/5 text-left mb-6">
                <p className="text-sm text-gray-400 mb-2">Servicio solicitado:</p>
                <p className="text-white font-medium">
                  {marketingServices.find(s => s.id === formData.service)?.title}
                </p>
                <p className="text-gold-500">
                  {marketingServices.find(s => s.id === formData.service)?.price}
                </p>
              </div>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setCurrentStep(1);
                  setFormData({
                    service: '',
                    platforms: [],
                    goals: [],
                    budget: '',
                    timeline: '',
                    currentSituation: '',
                    targetAudience: '',
                    competitors: '',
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
          title="Marketing & Publicidad" 
          subtitle="Impulsa tu negocio con estrategias efectivas"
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
            {/* Step 1: Service Selection */}
            {currentStep === 1 && (
              <div className="glass-card p-8">
                <h2 className="font-heading font-bold text-xl text-white mb-2">
                  ¿Qué servicio de marketing necesitas?
                </h2>
                <p className="text-gray-400 mb-6">
                  Selecciona el servicio que mejor se adapte a tus objetivos
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {marketingServices.map((service) => (
                    <motion.button
                      key={service.id}
                      onClick={() => setFormData({ ...formData, service: service.id })}
                      className={`relative p-5 rounded-xl text-left transition-all ${
                        formData.service === service.id
                          ? 'bg-gold-500/10 border-2 border-gold-500'
                          : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {service.popular && (
                        <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-gold-500 text-dark-950 text-xs font-bold">
                          Popular
                        </span>
                      )}
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                        formData.service === service.id ? 'bg-gold-500 text-dark-950' : 'bg-white/10 text-white'
                      }`}>
                        <service.icon size={20} />
                      </div>
                      <h3 className="font-heading font-bold text-white mb-1">{service.title}</h3>
                      <p className="text-xs text-gray-400 mb-2">{service.description}</p>
                      <p className="font-heading font-semibold text-gold-500 text-sm mb-2">{service.price}</p>
                      <ul className="space-y-1">
                        {service.features.slice(0, 3).map((feature) => (
                          <li key={feature} className="flex items-center gap-1.5 text-xs text-gray-300">
                            <Check size={12} className="text-green-400" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Goals & Platforms */}
            {currentStep === 2 && (
              <div className="glass-card p-8">
                <h2 className="font-heading font-bold text-xl text-white mb-2">
                  Define tus objetivos
                </h2>
                <p className="text-gray-400 mb-6">
                  ¿Qué quieres lograr con tu estrategia de marketing?
                </p>

                {/* Goals */}
                <div className="mb-8">
                  <h3 className="font-heading font-semibold text-white mb-4">Objetivos principales</h3>
                  <div className="flex flex-wrap gap-2">
                    {goals.map((goal) => (
                      <button
                        key={goal}
                        onClick={() => toggleGoal(goal)}
                        className={`px-4 py-2 rounded-full text-sm transition-all ${
                          formData.goals.includes(goal)
                            ? 'bg-gold-500 text-dark-950 font-medium'
                            : 'bg-white/5 text-gray-300 hover:bg-white/10'
                        }`}
                      >
                        {goal}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Platforms */}
                <div className="mb-8">
                  <h3 className="font-heading font-semibold text-white mb-4">Plataformas de interés</h3>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                    {platforms.map((platform) => (
                      <motion.button
                        key={platform.id}
                        onClick={() => togglePlatform(platform.id)}
                        className={`p-4 rounded-xl flex flex-col items-center gap-2 transition-all ${
                          formData.platforms.includes(platform.id)
                            ? 'bg-gold-500/10 border-2 border-gold-500'
                            : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <platform.icon size={24} className={
                          formData.platforms.includes(platform.id) ? 'text-gold-500' : 'text-gray-400'
                        } />
                        <span className="text-xs text-gray-300">{platform.name}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <h3 className="font-heading font-semibold text-white mb-4">Presupuesto mensual</h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {budgetRanges.map((range) => (
                      <motion.button
                        key={range.id}
                        onClick={() => setFormData({ ...formData, budget: range.value })}
                        className={`p-4 rounded-xl text-center transition-all ${
                          formData.budget === range.value
                            ? 'bg-gold-500/10 border-2 border-gold-500'
                            : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <DollarSign size={20} className={`mx-auto mb-2 ${
                          formData.budget === range.value ? 'text-gold-500' : 'text-gray-400'
                        }`} />
                        <span className="text-sm font-medium text-white">{range.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Details */}
            {currentStep === 3 && (
              <div className="glass-card p-8">
                <h2 className="font-heading font-bold text-xl text-white mb-2">
                  Cuéntanos más
                </h2>
                <p className="text-gray-400 mb-6">
                  Esta información nos ayudará a crear la estrategia perfecta
                </p>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Situación actual de marketing
                    </label>
                    <textarea
                      value={formData.currentSituation}
                      onChange={(e) => setFormData({ ...formData, currentSituation: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50 resize-none"
                      placeholder="¿Qué estás haciendo actualmente? ¿Tienes redes sociales activas?"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Público objetivo
                    </label>
                    <textarea
                      value={formData.targetAudience}
                      onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                      rows={2}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50 resize-none"
                      placeholder="Describe a tu cliente ideal (edad, ubicación, intereses, etc.)"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Competidores principales
                    </label>
                    <input
                      type="text"
                      value={formData.competitors}
                      onChange={(e) => setFormData({ ...formData, competitors: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold-500/50"
                      placeholder="¿Quiénes son tus principales competidores?"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      ¿Cuándo te gustaría comenzar?
                    </label>
                    <select
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold-500/50"
                    >
                      <option value="">Seleccionar</option>
                      <option value="immediately">Inmediatamente</option>
                      <option value="this-month">Este mes</option>
                      <option value="next-month">Próximo mes</option>
                      <option value="exploring">Solo explorando opciones</option>
                    </select>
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
                      placeholder="¿Hay algo más que debamos saber?"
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
                    <p className="text-sm text-gray-400 mb-1">Servicio seleccionado</p>
                    <p className="font-heading font-semibold text-white">
                      {marketingServices.find(s => s.id === formData.service)?.title}
                    </p>
                    <p className="text-gold-500">
                      {marketingServices.find(s => s.id === formData.service)?.price}
                    </p>
                  </div>

                  {formData.goals.length > 0 && (
                    <div className="p-4 rounded-xl bg-white/5">
                      <p className="text-sm text-gray-400 mb-2">Objetivos</p>
                      <div className="flex flex-wrap gap-2">
                        {formData.goals.map((goal) => (
                          <span key={goal} className="px-3 py-1 rounded-full bg-primary-500/20 text-primary-300 text-sm">
                            {goal}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {formData.platforms.length > 0 && (
                    <div className="p-4 rounded-xl bg-white/5">
                      <p className="text-sm text-gray-400 mb-2">Plataformas</p>
                      <div className="flex flex-wrap gap-2">
                        {formData.platforms.map((platformId) => {
                          const platform = platforms.find(p => p.id === platformId);
                          return (
                            <span key={platformId} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/20 text-gold-500 text-sm">
                              <platform.icon size={14} />
                              {platform.name}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="p-4 rounded-xl bg-white/5">
                    <p className="text-sm text-gray-400 mb-1">Presupuesto mensual</p>
                    <p className="font-medium text-white">
                      {budgetRanges.find(b => b.value === formData.budget)?.label || 'No especificado'}
                    </p>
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
                    (currentStep === 1 && !formData.service) ||
                    (currentStep === 2 && formData.goals.length === 0)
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
