'use client';

import { motion } from 'framer-motion';
import { SparklesIcon, ClockIcon, ShieldCheckIcon, StarIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

const benefits = [
  {
    icon: SparklesIcon,
    title: 'Resultados Inmediatos',
    description: 'Notarás la diferencia desde la primera sesión con resultados visibles al instante.'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Tratamiento Seguro',
    description: 'Utilizamos productos profesionales que protegen el esmalte dental durante el proceso.'
  },
  {
    icon: ClockIcon,
    title: 'Proceso Rápido',
    description: 'Sesiones de 60-90 minutos para obtener una sonrisa más blanca y brillante.'
  },
  {
    icon: StarIcon,
    title: 'Resultados Duraderos',
    description: 'Con el cuidado adecuado, los resultados pueden durar de 1 a 3 años.'
  }
];

const beforeAfter = [
  {
    id: 1,
    patientName: 'María González',
    age: 28,
    treatment: 'Blanqueamiento Profesional',
    description: 'Eliminación de manchas por café y tabaco'
  },
  {
    id: 2,
    patientName: 'Carlos Rodríguez',
    age: 35,
    treatment: 'Blanqueamiento Láser',
    description: 'Mejora del color natural de los dientes'
  },
  {
    id: 3,
    patientName: 'Ana Martínez',
    age: 42,
    treatment: 'Blanqueamiento Combinado',
    description: 'Tratamiento en consultorio + mantenimiento en casa'
  }
];

const treatmentTypes = [
  {
    name: 'Blanqueamiento en Consultorio',
    duration: '60-90 minutos',
    sessions: '1-2 sesiones',
    results: 'Hasta 8 tonos más blanco',
    price: 'Desde $299',
    features: [
      'Gel blanqueador profesional',
      'Activación con luz LED',
      'Protección de encías',
      'Resultados inmediatos'
    ]
  },
  {
    name: 'Blanqueamiento en Casa',
    duration: '2-4 horas diarias',
    sessions: '7-14 días',
    results: 'Hasta 5 tonos más blanco',
    price: 'Desde $199',
    features: [
      'Férulas personalizadas',
      'Gel blanqueador graduado',
      'Instrucciones detalladas',
      'Seguimiento profesional'
    ]
  },
  {
    name: 'Tratamiento Combinado',
    duration: 'Sesión + mantenimiento',
    sessions: '1 sesión + 7 días casa',
    results: 'Hasta 10 tonos más blanco',
    price: 'Desde $399',
    features: [
      'Lo mejor de ambos métodos',
      'Resultados superiores',
      'Mantenimiento incluido',
      'Garantía extendida'
    ]
  }
];

export default function BlanqueamientoClient() {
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
              Blanqueamiento Dental
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-blue-100"
            >
              Recupera la blancura natural de tu sonrisa con tratamientos profesionales seguros y efectivos
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Agendar Consulta
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Ver Resultados
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué elegir nuestro blanqueamiento?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Utilizamos las técnicas más avanzadas y seguras para darte la sonrisa blanca que siempre has deseado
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
                className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-blue-600" />
                </div>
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

      {/* Treatment Types Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tipos de Blanqueamiento
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Elige el tratamiento que mejor se adapte a tus necesidades y estilo de vida
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {treatmentTypes.map((treatment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {treatment.name}
                </h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duración:</span>
                    <span className="font-semibold">{treatment.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sesiones:</span>
                    <span className="font-semibold">{treatment.sessions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Resultados:</span>
                    <span className="font-semibold">{treatment.results}</span>
                  </div>
                </div>
                <div className="border-t pt-4 mb-6">
                  <ul className="space-y-2">
                    {treatment.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-600">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-4">
                    {treatment.price}
                  </div>
                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                    Elegir Plan
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Resultados Reales
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mira las transformaciones increíbles que hemos logrado con nuestros pacientes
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
                className="bg-gray-50 rounded-lg overflow-hidden shadow-lg"
              >
                <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-gray-500 font-semibold">Antes / Después</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {case_item.patientName}
                  </h3>
                  <p className="text-gray-600 mb-2">
                    {case_item.age} años • {case_item.treatment}
                  </p>
                  <p className="text-gray-700">
                    {case_item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Proceso del Tratamiento
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un proceso simple y cómodo para obtener los mejores resultados
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  step: '1',
                  title: 'Consulta Inicial',
                  description: 'Evaluamos el estado de tus dientes y determinamos el mejor tratamiento'
                },
                {
                  step: '2',
                  title: 'Preparación',
                  description: 'Limpieza dental y protección de encías antes del blanqueamiento'
                },
                {
                  step: '3',
                  title: 'Aplicación',
                  description: 'Aplicamos el gel blanqueador y activamos con luz LED especializada'
                },
                {
                  step: '4',
                  title: 'Resultados',
                  description: 'Disfruta de tu nueva sonrisa más blanca y brillante'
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
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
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
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ¿Listo para una sonrisa más blanca?
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Agenda tu consulta gratuita y descubre cómo podemos transformar tu sonrisa
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Agendar Consulta Gratuita
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Llamar Ahora
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}