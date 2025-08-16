'use client';

import { motion } from 'framer-motion';
import { AdjustmentsHorizontalIcon, EyeSlashIcon, ClockIcon, StarIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

const treatments = [
  {
    title: 'Brackets Tradicionales',
    description: 'Tratamiento ortodóncico clásico con brackets metálicos de alta calidad y eficacia comprobada.',
    icon: AdjustmentsHorizontalIcon,
    price: 'Desde $800',
    duration: '18-24 meses',
    features: ['Más económico', 'Muy efectivo', 'Resultados predecibles'],
    color: 'blue'
  },
  {
    title: 'Brackets Estéticos',
    description: 'Brackets de cerámica o zafiro que se mimetizan con el color natural de tus dientes.',
    icon: StarIcon,
    price: 'Desde $1,200',
    duration: '18-24 meses',
    features: ['Discretos', 'Resistentes', 'Estéticamente agradables'],
    color: 'teal'
  },
  {
    title: 'Ortodoncia Invisible',
    description: 'Alineadores transparentes removibles para corregir tu sonrisa de forma casi imperceptible.',
    icon: EyeSlashIcon,
    href: '/servicios/ortodoncia-invisible',
    price: 'Desde $1,800',
    duration: '12-18 meses',
    features: ['Invisible', 'Removible', 'Cómodo'],
    color: 'green'
  }
];

const benefits = [
  {
    title: 'Mejora la Función',
    description: 'Corrige problemas de mordida y masticación para una mejor salud oral.',
    icon: '🦷'
  },
  {
    title: 'Estética Dental',
    description: 'Alinea tus dientes para una sonrisa más atractiva y armoniosa.',
    icon: '😊'
  },
  {
    title: 'Salud a Largo Plazo',
    description: 'Facilita la higiene dental y previene problemas futuros.',
    icon: '💪'
  },
  {
    title: 'Confianza Personal',
    description: 'Aumenta tu autoestima con una sonrisa perfectamente alineada.',
    icon: '✨'
  }
];

const faqs = [
  {
    question: '¿A qué edad se puede iniciar un tratamiento de ortodoncia?',
    answer: 'La ortodoncia puede iniciarse a cualquier edad. En niños, se recomienda una primera evaluación a los 7 años, pero los adultos también pueden beneficiarse de estos tratamientos.'
  },
  {
    question: '¿Duele el tratamiento de ortodoncia?',
    answer: 'Es normal sentir molestias leves los primeros días después de colocar o ajustar los brackets. Estas molestias son temporales y se pueden manejar con analgésicos comunes.'
  },
  {
    question: '¿Cuánto tiempo dura un tratamiento de ortodoncia?',
    answer: 'La duración varía según la complejidad del caso, pero generalmente oscila entre 12 y 24 meses. Tu ortodoncista te dará un estimado más preciso después de la evaluación.'
  },
  {
    question: '¿Qué cuidados especiales requiere la ortodoncia?',
    answer: 'Es importante mantener una excelente higiene oral, evitar alimentos duros o pegajosos, y asistir a todas las citas de control programadas.'
  }
];

export default function OrtodonciaClient() {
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
              Ortodoncia
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-blue-100"
            >
              Alinea tu sonrisa con nuestros tratamientos ortodóncicos personalizados
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Evaluación Gratuita
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Ver Tratamientos
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Treatments Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tipos de Ortodoncia
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Encuentra el tratamiento ortodóncico que mejor se adapte a tu estilo de vida
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {treatments.map((treatment, index) => {
              const IconComponent = treatment.icon;
              const colorClasses: Record<string, string> = {
                blue: 'bg-blue-100 text-blue-600 group-hover:bg-blue-200',
                teal: 'bg-teal-100 text-teal-600 group-hover:bg-teal-200',
                green: 'bg-green-100 text-green-600 group-hover:bg-green-200'
              };
              const buttonClasses: Record<string, string> = {
                blue: 'bg-blue-600 hover:bg-blue-700',
                teal: 'bg-teal-600 hover:bg-teal-700',
                green: 'bg-green-600 hover:bg-green-700'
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
                  <div className={`w-16 h-16 ${colorClasses[treatment.color]} rounded-full flex items-center justify-center mx-auto mb-6 transition-colors`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                    {treatment.title}
                  </h3>
                  <p className="text-gray-600 mb-6 text-center">
                    {treatment.description}
                  </p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Precio:</span>
                      <span className={`font-semibold text-${treatment.color}-600`}>{treatment.price}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Duración:</span>
                      <span className="font-semibold">{treatment.duration}</span>
                    </div>
                  </div>

                  <div className="border-t pt-4 mb-6">
                    <ul className="space-y-2">
                      {treatment.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-600">
                          <div className={`w-2 h-2 bg-${treatment.color}-600 rounded-full mr-3`}></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {treatment.href ? (
                    <Link href={treatment.href}>
                      <button className={`w-full ${buttonClasses[treatment.color]} text-white py-3 rounded-lg font-semibold transition-colors`}>
                        Más Información
                      </button>
                    </Link>
                  ) : (
                    <button className={`w-full ${buttonClasses[treatment.color]} text-white py-3 rounded-lg font-semibold transition-colors`}>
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
              Beneficios de la Ortodoncia
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Más que una sonrisa bonita: mejora tu salud oral y calidad de vida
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

      {/* Process Timeline */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Proceso de Tratamiento
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un camino estructurado hacia tu sonrisa perfecta
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-5 gap-8">
              {[
                {
                  step: '1',
                  title: 'Evaluación',
                  description: 'Examen completo y radiografías'
                },
                {
                  step: '2',
                  title: 'Diagnóstico',
                  description: 'Plan de tratamiento personalizado'
                },
                {
                  step: '3',
                  title: 'Colocación',
                  description: 'Instalación del aparato ortodóncico'
                },
                {
                  step: '4',
                  title: 'Seguimiento',
                  description: 'Controles y ajustes regulares'
                },
                {
                  step: '5',
                  title: 'Retención',
                  description: 'Mantenimiento de resultados'
                }
              ].map((step, index) => (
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
                  <p className="text-gray-600 text-sm">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Preguntas Frecuentes
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Resolvemos tus dudas sobre el tratamiento ortodóncico
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600">
                  {faq.answer}
                </p>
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
              ¿Listo para alinear tu sonrisa?
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Agenda tu evaluación gratuita y descubre cuál es el mejor tratamiento ortodóncico para ti
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Evaluación Gratuita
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