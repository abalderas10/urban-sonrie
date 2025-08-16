'use client';

import { motion } from 'framer-motion';
import {
  AcademicCapIcon,
  ClockIcon,
  CurrencyDollarIcon,
  HeartIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UserGroupIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';

const WhyChooseUsSection = () => {
  const reasons = [
    {
      icon: AcademicCapIcon,
      title: 'Especialistas Certificados',
      description: 'Nuestro equipo cuenta con especialistas certificados internacionalmente con más de 15 años de experiencia.',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100',
    },
    {
      icon: SparklesIcon,
      title: 'Tecnología de Vanguardia',
      description: 'Equipos de última generación incluyendo tomografía 3D, láser dental y sistemas de ortodoncia digital.',
      color: 'from-teal-500 to-teal-600',
    bgColor: 'from-teal-50 to-teal-100',
    },
    {
      icon: HeartIcon,
      title: 'Atención Personalizada',
      description: 'Cada paciente recibe un plan de tratamiento único diseñado específicamente para sus necesidades.',
      color: 'from-pink-500 to-pink-600',
      bgColor: 'from-pink-50 to-pink-100',
    },
    {
      icon: ShieldCheckIcon,
      title: 'Garantía de Calidad',
      description: 'Todos nuestros tratamientos incluyen garantía y seguimiento post-tratamiento sin costo adicional.',
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
    },
    {
      icon: ClockIcon,
      title: 'Horarios Flexibles',
      description: 'Atención de lunes a sábado con horarios extendidos y citas de emergencia 24/7.',
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100',
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Planes de Financiamiento',
      description: 'Opciones de pago flexibles y planes de financiamiento sin intereses hasta 24 meses.',
      color: 'from-teal-500 to-teal-600',
      bgColor: 'from-teal-50 to-teal-100',
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Consulta Inicial',
      description: 'Evaluación completa y diagnóstico personalizado sin costo.',
      icon: UserGroupIcon,
    },
    {
      step: '02',
      title: 'Plan de Tratamiento',
      description: 'Diseñamos un plan específico con cronograma y presupuesto detallado.',
      icon: WrenchScrewdriverIcon,
    },
    {
      step: '03',
      title: 'Tratamiento',
      description: 'Ejecutamos el plan con la más alta calidad y tecnología avanzada.',
      icon: SparklesIcon,
    },
    {
      step: '04',
      title: 'Seguimiento',
      description: 'Monitoreo continuo para garantizar resultados óptimos y duraderos.',
      icon: ShieldCheckIcon,
    },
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
            ¿Por qué somos{' '}
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              tu mejor opción?
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Combinamos experiencia, tecnología y un enfoque humano para brindarte 
            la mejor atención dental en un ambiente cómodo y moderno.
          </motion.p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 p-8 h-full border border-gray-100">
                  <motion.div
                    className={`w-16 h-16 bg-gradient-to-r ${reason.color} rounded-2xl flex items-center justify-center mb-6`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{reason.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{reason.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-3xl p-8 md:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nuestro{' '}
              <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                Proceso de Atención
              </span>
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Un proceso estructurado y personalizado que garantiza los mejores resultados para tu sonrisa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center relative"
                >
                  {/* Connection Line */}
                  {index < processSteps.length - 1 && (
                    <motion.div
                      className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-blue-300 to-teal-300 z-0"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: index * 0.2 }}
                      viewport={{ once: true }}
                    />
                  )}
                  
                  <motion.div
                    className="relative z-10 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ y: -5 }}
                  >
                    <motion.div
                      className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4 relative"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <IconComponent className="w-8 h-8 text-white" />
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {step.step}
                      </div>
                    </motion.div>
                    <h4 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '98%', label: 'Satisfacción del Cliente', color: 'text-green-500' },
              { number: '5000+', label: 'Pacientes Atendidos', color: 'text-blue-500' },
              { number: '15+', label: 'Años de Experiencia', color: 'text-teal-500' },
              { number: '24/7', label: 'Atención de Emergencia', color: 'text-orange-500' },
            ].map((stat, index) => (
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

export default WhyChooseUsSection;