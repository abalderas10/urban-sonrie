'use client';

import { motion } from 'framer-motion';
import { CheckCircleIcon, HeartIcon, ShieldCheckIcon, SparklesIcon } from '@heroicons/react/24/outline';

const AboutSection = () => {
  const features = [
    {
      icon: HeartIcon,
      title: 'Atención Personalizada',
      description: 'Cada paciente recibe un plan de tratamiento único diseñado específicamente para sus necesidades.',
    },
    {
      icon: SparklesIcon,
      title: 'Tecnología Avanzada',
      description: 'Equipos de última generación para diagnósticos precisos y tratamientos más efectivos.',
    },
    {
      icon: ShieldCheckIcon,
      title: 'Seguridad Garantizada',
      description: 'Protocolos de bioseguridad estrictos y materiales de la más alta calidad.',
    },
    {
      icon: CheckCircleIcon,
      title: 'Resultados Comprobados',
      description: 'Miles de sonrisas transformadas con una tasa de éxito del 98% en nuestros tratamientos.',
    },
  ];

  const stats = [
    { number: '15+', label: 'Años de Experiencia', color: 'text-blue-600' },
    { number: '5000+', label: 'Pacientes Atendidos', color: 'text-teal-500' },
    { number: '98%', label: 'Tasa de Satisfacción', color: 'text-teal-500' },
    { number: '24/7', label: 'Atención de Emergencia', color: 'text-orange-500' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Tu{' '}
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Sonrisa, Nuestra Pasión
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            En Urban Sonríe, creemos que una sonrisa saludable es el reflejo de una vida plena. 
            Combinamos la última tecnología dental con un enfoque humano y personalizado para ofrecerte 
            una experiencia única. Nuestra misión es devolverte la confianza para sonreír sin límites.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Transformamos vidas a través de{' '}
              <span className="bg-gradient-to-r from-teal-500 to-blue-600 bg-clip-text text-transparent">
                sonrisas saludables
              </span>
            </h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              En Urban Sonríe, entendemos que una sonrisa va más allá de la estética. Es confianza, 
              salud y bienestar. Por eso, cada tratamiento está diseñado para brindarte resultados 
              duraderos que transformarán no solo tu sonrisa, sino tu calidad de vida.
            </p>
            
            <div className="space-y-4">
              {[
                'Diagnóstico integral con tecnología 3D',
                'Planes de tratamiento personalizados',
                'Seguimiento post-tratamiento garantizado',
                'Financiamiento flexible disponible',
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3"
                >
                  <CheckCircleIcon className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image */}
              <motion.div
                className="w-full h-80 md:h-96 bg-gradient-to-br from-blue-50 to-teal-50 rounded-3xl shadow-xl overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <HeartIcon className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-gray-600 font-medium">Equipo Profesional</p>
                    <p className="text-gray-500 text-sm">Especialistas Certificados</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Cards */}
              <motion.div
                className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-lg"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 2, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-500 mb-1">✓</div>
                  <div className="text-xs text-gray-600">Certificado</div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -left-4 bg-white p-4 rounded-2xl shadow-lg"
                animate={{
                  y: [0, 10, 0],
                  rotate: [0, -2, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">15+</div>
                  <div className="text-xs text-gray-600">Años</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <IconComponent className="w-8 h-8 text-white" />
                </motion.div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h4>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-3xl p-8 md:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <motion.div
                  className={`text-4xl md:text-5xl font-bold ${stat.color} mb-2`}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  {stat.number}
                </motion.div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;