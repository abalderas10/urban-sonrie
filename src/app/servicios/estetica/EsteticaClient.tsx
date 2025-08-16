'use client';

import { motion } from 'framer-motion';
import { SparklesIcon, StarIcon, PaintBrushIcon, CameraIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

const services = [
  {
    title: 'Blanqueamiento Dental',
    description: 'Recupera la blancura natural de tus dientes con tratamientos profesionales seguros y efectivos.',
    icon: SparklesIcon,
    href: '/servicios/blanqueamiento',
    price: 'Desde $299',
    duration: '60-90 min',
    features: ['Sin dolor', 'Resultados inmediatos', 'Duración 1-3 años']
  },
  {
    title: 'Carillas Dentales',
    description: 'Transforma completamente tu sonrisa con carillas de porcelana o composite personalizadas.',
    icon: PaintBrushIcon,
    href: '/servicios/carillas',
    price: 'Desde $400',
    duration: '2-3 semanas',
    features: ['Diseño personalizado', 'Resultados naturales', 'Duración 10-15 años']
  },
  {
    title: 'Diseño de Sonrisa 3D',
    description: 'Visualiza tu nueva sonrisa antes del tratamiento con tecnología de diseño digital avanzada.',
    icon: CameraIcon,
    href: '/servicios/diseno-sonrisa',
    price: 'Consulta gratuita',
    duration: '30-45 min',
    features: ['Simulación 3D', 'Planificación precisa', 'Resultados predecibles']
  }
];

const beforeAfter = [
  {
    id: 1,
    treatment: 'Blanqueamiento + Carillas',
    description: 'Transformación completa de sonrisa',
    duration: '3 semanas'
  },
  {
    id: 2,
    treatment: 'Diseño de Sonrisa Digital',
    description: 'Corrección de forma y color',
    duration: '2 semanas'
  },
  {
    id: 3,
    treatment: 'Carillas de Porcelana',
    description: 'Mejora estética integral',
    duration: '3 semanas'
  }
];

export default function EsteticaClient() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-teal-600 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Estética Dental
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-blue-100"
            >
              Transforma tu sonrisa con tratamientos estéticos de vanguardia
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

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nuestros Servicios Estéticos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubre cómo podemos transformar tu sonrisa con tratamientos personalizados
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-xl transition-shadow group"
                >
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                    <IconComponent className="w-8 h-8 text-blue-600" />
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
                      <span className="font-semibold text-blue-600">{service.price}</span>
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
                          <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href={service.href}>
                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                      Más Información
                    </button>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Before/After Gallery */}
      <section className="py-16 bg-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Transformaciones Reales
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mira los increíbles resultados que hemos logrado con nuestros tratamientos estéticos
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {beforeAfter.map((case_item, index) => (
              <motion.div
                key={case_item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="aspect-video bg-gradient-to-br from-pink-200 to-pink-300 flex items-center justify-center">
                  <span className="text-pink-700 font-semibold">Antes / Después</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {case_item.treatment}
                  </h3>
                  <p className="text-gray-600 mb-2">
                    {case_item.description}
                  </p>
                  <p className="text-pink-600 font-semibold">
                    Duración: {case_item.duration}
                  </p>
                </div>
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
              Nuestro Proceso
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un enfoque sistemático para lograr la sonrisa de tus sueños
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  step: '1',
                  title: 'Consulta',
                  description: 'Evaluación completa y análisis de tu sonrisa actual'
                },
                {
                  step: '2',
                  title: 'Diseño',
                  description: 'Creación de tu plan de tratamiento personalizado'
                },
                {
                  step: '3',
                  title: 'Tratamiento',
                  description: 'Aplicación de los procedimientos estéticos seleccionados'
                },
                {
                  step: '4',
                  title: 'Resultado',
                  description: 'Disfruta de tu nueva sonrisa transformada'
                }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-pink-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-pink-600 to-pink-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ¿Listo para transformar tu sonrisa?
            </h2>
            <p className="text-xl mb-8 text-pink-100 max-w-2xl mx-auto">
              Agenda tu consulta gratuita y descubre cómo podemos crear la sonrisa perfecta para ti
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-pink-600 px-8 py-3 rounded-lg font-semibold hover:bg-pink-50 transition-colors">
                Consulta Gratuita
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-pink-600 transition-colors">
                Ver Más Casos
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}