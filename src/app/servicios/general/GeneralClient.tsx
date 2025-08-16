'use client';

import { motion } from 'framer-motion';
import { SparklesIcon, ShieldCheckIcon, HeartIcon, ClockIcon, CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

const services = [
  {
    title: 'Limpieza Dental Profesional',
    description: 'Eliminación de placa bacteriana y sarro para mantener tus dientes y encías saludables.',
    icon: SparklesIcon,
    price: 'Desde $80',
    duration: '45-60 min',
    frequency: 'Cada 6 meses',
    features: ['Previene caries', 'Elimina mal aliento', 'Encías más sanas'],
    color: 'blue'
  },
  {
    title: 'Empastes y Restauraciones',
    description: 'Tratamiento de caries con materiales estéticos de última generación.',
    icon: ShieldCheckIcon,
    price: 'Desde $120',
    duration: '30-60 min',
    frequency: 'Según necesidad',
    features: ['Materiales estéticos', 'Sin dolor', 'Duración prolongada'],
    color: 'green'
  },
  {
    title: 'Extracciones Simples',
    description: 'Extracción de dientes dañados o problemáticos con técnicas mínimamente invasivas.',
    icon: HeartIcon,
    price: 'Desde $100',
    duration: '20-45 min',
    frequency: 'Según necesidad',
    features: ['Mínimo dolor', 'Recuperación rápida', 'Técnicas avanzadas'],
    color: 'red'
  },
  {
    title: 'Revisiones Preventivas',
    description: 'Exámenes regulares para detectar problemas temprano y mantener tu salud oral.',
    icon: CheckCircleIcon,
    price: 'Desde $50',
    duration: '30 min',
    frequency: 'Cada 6 meses',
    features: ['Detección temprana', 'Radiografías incluidas', 'Plan preventivo'],
    color: 'teal'
  }
];

const preventiveTips = [
  {
    title: 'Cepillado Correcto',
    description: 'Cepilla tus dientes al menos 2 veces al día con pasta fluorada.',
    icon: '🦷',
    tip: 'Usa movimientos circulares suaves durante 2 minutos'
  },
  {
    title: 'Uso del Hilo Dental',
    description: 'Limpia entre tus dientes diariamente para eliminar placa bacteriana.',
    icon: '🧵',
    tip: 'Usa hilo dental antes del cepillado nocturno'
  },
  {
    title: 'Enjuague Bucal',
    description: 'Complementa tu higiene con enjuague antibacteriano.',
    icon: '💧',
    tip: 'Enjuaga durante 30 segundos después del cepillado'
  },
  {
    title: 'Alimentación Saludable',
    description: 'Limita el consumo de azúcares y alimentos ácidos.',
    icon: '🥕',
    tip: 'Consume frutas, verduras y lácteos ricos en calcio'
  }
];

const emergencies = [
  {
    situation: 'Dolor de Muelas Intenso',
    action: 'Enjuaga con agua tibia y toma analgésicos. Contacta inmediatamente.',
    urgency: 'Alta'
  },
  {
    situation: 'Diente Roto o Fracturado',
    action: 'Guarda los fragmentos en leche y acude de inmediato.',
    urgency: 'Alta'
  },
  {
    situation: 'Sangrado de Encías',
    action: 'Enjuaga suavemente y aplica presión con gasa limpia.',
    urgency: 'Media'
  },
  {
    situation: 'Objeto Atascado',
    action: 'Usa hilo dental suavemente. No uses objetos punzantes.',
    urgency: 'Media'
  }
];

export default function GeneralClient() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Odontología General
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-emerald-100"
            >
              Cuidado dental integral para toda la familia con los más altos estándares de calidad
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-colors">
                Agendar Cita
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-colors">
                Emergencias
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nuestros Servicios
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tratamientos esenciales para mantener tu salud oral en óptimas condiciones
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              const colorClasses: Record<string, string> = {
                blue: 'bg-blue-100 text-blue-600 group-hover:bg-blue-200',
                green: 'bg-green-100 text-green-600 group-hover:bg-green-200',
                red: 'bg-red-100 text-red-600 group-hover:bg-red-200',
                teal: 'bg-teal-100 text-teal-600 group-hover:bg-teal-200'
              };
              const buttonClasses: Record<string, string> = {
                blue: 'bg-blue-600 hover:bg-blue-700',
                green: 'bg-green-600 hover:bg-green-700',
                red: 'bg-red-600 hover:bg-red-700',
                teal: 'bg-teal-600 hover:bg-teal-700'
              };
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-xl transition-shadow group"
                >
                  <div className={`w-12 h-12 ${colorClasses[service.color]} rounded-full flex items-center justify-center mx-auto mb-4 transition-colors`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-center text-sm">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Precio:</span>
                      <span className={`font-semibold text-${service.color}-600`}>{service.price}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Duración:</span>
                      <span className="font-semibold">{service.duration}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Frecuencia:</span>
                      <span className="font-semibold">{service.frequency}</span>
                    </div>
                  </div>

                  <div className="border-t pt-3 mb-4">
                    <ul className="space-y-1">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-600 text-sm">
                          <div className={`w-1.5 h-1.5 bg-${service.color}-600 rounded-full mr-2`}></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className={`w-full ${buttonClasses[service.color]} text-white py-2 rounded-lg font-semibold transition-colors text-sm`}>
                    Agendar
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Prevention Tips */}
      <section className="py-16 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Consejos de Prevención
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mantén tu salud oral en casa con estos consejos profesionales
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {preventiveTips.map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{tip.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {tip.title}
                </h3>
                <p className="text-gray-600 mb-3">
                  {tip.description}
                </p>
                <div className="bg-emerald-100 rounded-lg p-3">
                  <p className="text-emerald-700 font-medium text-sm">
                    💡 {tip.tip}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Guide */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Guía de Emergencias
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Qué hacer en caso de emergencias dentales antes de llegar a la clínica
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {emergencies.map((emergency, index) => {
                const urgencyColors: Record<string, string> = {
                  Alta: 'bg-red-100 text-red-800 border-red-200',
                  Media: 'bg-yellow-100 text-yellow-800 border-yellow-200'
                };
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {emergency.situation}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${urgencyColors[emergency.urgency]}`}>
                        {emergency.urgency}
                      </span>
                    </div>
                    <p className="text-gray-600">
                      {emergency.action}
                    </p>
                  </motion.div>
                );
              })}
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6 text-center"
            >
              <ExclamationTriangleIcon className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-red-900 mb-2">
                ¿Tienes una emergencia dental?
              </h3>
              <p className="text-red-700 mb-4">
                Contáctanos inmediatamente. Tenemos atención de emergencias las 24 horas.
              </p>
              <button className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                Llamar Emergencias: +52 55 1234 5679
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Appointment Section */}
      <section className="py-16 bg-emerald-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Programa tu Cita
                </h2>
                <p className="text-xl text-emerald-100 mb-6">
                  Mantén tu salud oral al día con revisiones regulares y tratamientos preventivos.
                </p>
                <ul className="space-y-3 text-emerald-100">
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-5 h-5 mr-3" />
                    Atención personalizada
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-5 h-5 mr-3" />
                    Tecnología de vanguardia
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-5 h-5 mr-3" />
                    Planes de financiamiento
                  </li>
                  <li className="flex items-center">
                    <CheckCircleIcon className="w-5 h-5 mr-3" />
                    Seguros dentales aceptados
                  </li>
                </ul>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-8 text-gray-900"
              >
                <h3 className="text-2xl font-bold mb-6 text-center">
                  Agenda tu Cita
                </h3>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Nombre</label>
                      <input type="text" className="w-full border border-gray-300 rounded-lg px-3 py-2" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Teléfono</label>
                      <input type="tel" className="w-full border border-gray-300 rounded-lg px-3 py-2" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input type="email" className="w-full border border-gray-300 rounded-lg px-3 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Servicio</label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                      <option>Selecciona un servicio</option>
                      <option>Limpieza dental</option>
                      <option>Revisión general</option>
                      <option>Empaste</option>
                      <option>Extracción</option>
                      <option>Emergencia</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Fecha preferida</label>
                    <input type="date" className="w-full border border-gray-300 rounded-lg px-3 py-2" />
                  </div>
                  <button className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors">
                    Agendar Cita
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}