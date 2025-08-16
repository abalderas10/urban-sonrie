'use client';

import { motion } from 'framer-motion';
import { CogIcon, ShieldCheckIcon, HeartIcon, ClockIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

const services = [
  {
    title: 'Implantes Dentales',
    description: 'Reemplazo de dientes perdidos con implantes de titanio de última generación.',
    icon: CogIcon,
    href: '/servicios/implantes',
    price: 'Desde $1,200',
    duration: '3-6 meses',
    features: ['Duración de por vida', 'Aspecto natural', 'Función completa'],
    color: 'blue'
  },
  {
    title: 'Prótesis Fijas',
    description: 'Coronas y puentes dentales para restaurar la función y estética de tu sonrisa.',
    icon: ShieldCheckIcon,
    price: 'Desde $600',
    duration: '2-3 semanas',
    features: ['Resistentes', 'Estéticas', 'Funcionales'],
    color: 'green'
  },
  {
    title: 'Prótesis Removibles',
    description: 'Dentaduras parciales o completas removibles de alta calidad y comodidad.',
    icon: HeartIcon,
    price: 'Desde $400',
    duration: '3-4 semanas',
    features: ['Cómodas', 'Ajuste perfecto', 'Fácil mantenimiento'],
    color: 'blue'
  }
];

const benefits = [
  {
    title: 'Restaura la Función',
    description: 'Recupera la capacidad de masticar y hablar correctamente.',
    icon: '🍎'
  },
  {
    title: 'Mejora la Estética',
    description: 'Devuelve la belleza natural a tu sonrisa.',
    icon: '😊'
  },
  {
    title: 'Preserva la Estructura',
    description: 'Mantiene la forma facial y previene el deterioro óseo.',
    icon: '🦴'
  },
  {
    title: 'Aumenta la Confianza',
    description: 'Recupera tu autoestima y seguridad personal.',
    icon: '💪'
  }
];

const process = [
  {
    step: '1',
    title: 'Evaluación Integral',
    description: 'Examen completo, radiografías y análisis de tu caso específico.',
    duration: '1 hora'
  },
  {
    step: '2',
    title: 'Plan de Tratamiento',
    description: 'Diseño personalizado del plan de rehabilitación más adecuado.',
    duration: '1 semana'
  },
  {
    step: '3',
    title: 'Preparación',
    description: 'Tratamientos previos necesarios y preparación de la boca.',
    duration: '2-4 semanas'
  },
  {
    step: '4',
    title: 'Rehabilitación',
    description: 'Colocación de implantes, prótesis o restauraciones.',
    duration: '1-6 meses'
  },
  {
    step: '5',
    title: 'Seguimiento',
    description: 'Controles regulares y mantenimiento a largo plazo.',
    duration: 'Permanente'
  }
];

const cases = [
  {
    id: 1,
    title: 'Rehabilitación Completa',
    description: 'Paciente con pérdida total de dientes superiores',
    treatment: 'Implantes + Prótesis Fija',
    duration: '6 meses',
    result: 'Función y estética 100% restauradas'
  },
  {
    id: 2,
    title: 'Rehabilitación Parcial',
    description: 'Reemplazo de molares perdidos',
    treatment: 'Implantes Individuales',
    duration: '4 meses',
    result: 'Masticación completamente recuperada'
  },
  {
    id: 3,
    title: 'Prótesis Removible',
    description: 'Dentadura completa inferior',
    treatment: 'Prótesis Total',
    duration: '1 mes',
    result: 'Comodidad y función mejoradas'
  }
];

export default function RehabilitacionClient() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Rehabilitación Oral
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-blue-100"
            >
              Recupera la función completa de tu boca con nuestros tratamientos especializados
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Consulta Gratuita
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Ver Casos
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Servicios de Rehabilitación
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Soluciones integrales para restaurar la función y estética de tu sonrisa
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              const colorClasses = {
                blue: 'bg-blue-100 text-blue-600 group-hover:bg-blue-200',
                green: 'bg-green-100 text-green-600 group-hover:bg-green-200',
                blue: 'bg-blue-100 text-blue-600 group-hover:bg-blue-200'
              };
              const buttonClasses = {
                blue: 'bg-blue-600 hover:bg-blue-700',
                green: 'bg-green-600 hover:bg-green-700',
                blue: 'bg-blue-600 hover:bg-blue-700'
              };
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-xl transition-shadow group"
                >
                  <div className={`w-16 h-16 ${colorClasses[service.color]} rounded-full flex items-center justify-center mx-auto mb-6 transition-colors`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 text-center">
                    {service.description}
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Precio:</span>
                      <span className={`font-semibold text-${service.color}-600`}>{service.price}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Duración:</span>
                      <span className="font-semibold">{service.duration}</span>
                    </div>
                  </div>

                  <div className="border-t pt-4 mb-6">
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-600">
                          <div className={`w-2 h-2 bg-${service.color}-600 rounded-full mr-3`}></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {service.href ? (
                    <Link href={service.href}>
                      <button className={`w-full ${buttonClasses[service.color]} text-white py-3 rounded-lg font-semibold transition-colors`}>
                        Más Información
                      </button>
                    </Link>
                  ) : (
                    <button className={`w-full ${buttonClasses[service.color]} text-white py-3 rounded-lg font-semibold transition-colors`}>
                      Consultar
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Beneficios de la Rehabilitación Oral
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Recupera no solo tu sonrisa, sino tu calidad de vida completa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Proceso de Rehabilitación
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un enfoque sistemático para restaurar completamente tu salud oral
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-5 gap-6">
              {process.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">
                    {step.description}
                  </p>
                  <p className="text-blue-600 font-semibold text-sm">
                    {step.duration}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cases Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Casos de Éxito
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Conoce algunos de nuestros casos de rehabilitación más exitosos
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {cases.map((case_item, index) => (
              <motion.div
                key={case_item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="aspect-video bg-gradient-to-br from-blue-200 to-blue-300 flex items-center justify-center">
                <span className="text-blue-700 font-semibold">Antes / Después</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {case_item.title}
                  </h3>
                  <p className="text-gray-600 mb-3">
                    {case_item.description}
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Tratamiento:</span>
                      <span className="font-semibold">{case_item.treatment}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Duración:</span>
                      <span className="font-semibold">{case_item.duration}</span>
                    </div>
                    <div className="pt-2 border-t">
                      <p className="text-blue-600 font-semibold">
                        {case_item.result}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ¿Necesitas rehabilitar tu sonrisa?
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Agenda tu consulta especializada y descubre cómo podemos restaurar completamente tu salud oral
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Consulta Especializada
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Ver Más Casos
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}