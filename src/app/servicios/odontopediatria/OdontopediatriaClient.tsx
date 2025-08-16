'use client';

import { motion } from 'framer-motion';
import { HeartIcon, SparklesIcon, ShieldCheckIcon, AcademicCapIcon } from '@heroicons/react/24/outline';

const services = [
  {
    title: 'Primera Visita',
    description: 'Examen dental completo y adaptación del niño al ambiente dental.',
    icon: HeartIcon,
    age: '1-3 años',
    duration: '30 min',
    price: 'Gratuita',
    features: ['Examen suave', 'Educación padres', 'Plan preventivo'],
    color: 'teal'
  },
  {
    title: 'Limpiezas Preventivas',
    description: 'Limpieza dental profesional adaptada para niños con técnicas suaves.',
    icon: SparklesIcon,
    age: '3+ años',
    duration: '30-45 min',
    price: 'Desde $60',
    features: ['Técnicas suaves', 'Fluorización', 'Educación higiene'],
    color: 'blue'
  },
  {
    title: 'Selladores Dentales',
    description: 'Protección de molares permanentes contra las caries.',
    icon: ShieldCheckIcon,
    age: '6-14 años',
    duration: '20-30 min',
    price: 'Desde $40',
    features: ['Prevención caries', 'Sin dolor', 'Duración años'],
    color: 'blue'
  },
  {
    title: 'Ortodoncia Temprana',
    description: 'Evaluación y tratamiento ortodóncico interceptivo.',
    icon: AcademicCapIcon,
    age: '7-11 años',
    duration: 'Variable',
    price: 'Consulta',
    features: ['Detección temprana', 'Guía crecimiento', 'Previene problemas'],
    color: 'teal'
  }
];

const ageGroups = [
  {
    age: '0-2 años',
    title: 'Bebés',
    description: 'Primeros cuidados y establecimiento de rutinas',
    tips: [
      'Limpiar encías con gasa húmeda',
      'Primera visita al año de edad',
      'Evitar biberón nocturno con azúcar'
    ],
    icon: '👶'
  },
  {
    age: '3-5 años',
    title: 'Preescolares',
    description: 'Desarrollo de hábitos y prevención de caries',
    tips: [
      'Cepillado supervisado 2 veces al día',
      'Pasta dental con flúor (cantidad de arroz)',
      'Limitar snacks azucarados'
    ],
    icon: '🧒'
  },
  {
    age: '6-12 años',
    title: 'Escolares',
    description: 'Transición a dientes permanentes y autonomía',
    tips: [
      'Cepillado independiente supervisado',
      'Selladores en molares permanentes',
      'Evaluación ortodóncica'
    ],
    icon: '👦'
  },
  {
    age: '13+ años',
    title: 'Adolescentes',
    description: 'Cuidado integral y estética dental',
    tips: [
      'Higiene completa independiente',
      'Tratamientos estéticos si es necesario',
      'Educación sobre hábitos saludables'
    ],
    icon: '👨‍🎓'
  }
];

const tips = [
  {
    title: 'Hacer el Cepillado Divertido',
    description: 'Usa canciones, temporizadores coloridos o aplicaciones interactivas.',
    icon: '🎵'
  },
  {
    title: 'Dar Buen Ejemplo',
    description: 'Cepíllate los dientes junto con tu hijo para modelar el comportamiento.',
    icon: '👨‍👩‍👧‍👦'
  },
  {
    title: 'Recompensar Buenos Hábitos',
    description: 'Usa un calendario de cepillado con stickers como motivación.',
    icon: '⭐'
  },
  {
    title: 'Elegir Herramientas Atractivas',
    description: 'Cepillos de dientes coloridos y pasta dental con sabores que les gusten.',
    icon: '🦷'
  }
];

const commonConcerns = [
  {
    concern: 'Mi hijo tiene miedo al dentista',
    solution: 'Usamos técnicas de adaptación gradual, ambiente amigable y explicaciones apropiadas para la edad.',
    icon: '😰'
  },
  {
    concern: 'Cuándo debe ser la primera visita',
    solution: 'Recomendamos la primera visita al cumplir 1 año o 6 meses después del primer diente.',
    icon: '📅'
  },
  {
    concern: 'Mi hijo no se deja cepillar',
    solution: 'Te enseñamos técnicas para hacer el cepillado más fácil y divertido.',
    icon: '🪥'
  },
  {
    concern: 'Uso del chupete y dedo',
    solution: 'Orientamos sobre cuándo y cómo dejar estos hábitos para evitar problemas dentales.',
    icon: '🍼'
  }
];

export default function OdontopediatriaClient() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-400 via-teal-400 to-cyan-400 text-white py-20">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Odontopediatría
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-white/90"
            >
              Cuidado dental especializado para niños en un ambiente divertido y seguro
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Primera Visita Gratis
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Consejos para Padres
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
              Servicios para Niños
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tratamientos dentales especializados diseñados específicamente para los más pequeños
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              const colorClasses: Record<string, string> = {
                teal: 'bg-teal-100 text-teal-600 group-hover:bg-teal-200',
                blue: 'bg-blue-100 text-blue-600 group-hover:bg-blue-200'
              };
              const buttonClasses: Record<string, string> = {
                teal: 'bg-teal-600 hover:bg-teal-700',
                blue: 'bg-blue-600 hover:bg-blue-700'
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
                      <span className="text-gray-500">Edad:</span>
                      <span className="font-semibold">{service.age}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Duración:</span>
                      <span className="font-semibold">{service.duration}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Precio:</span>
                      <span className={`font-semibold text-${service.color}-600`}>{service.price}</span>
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

      {/* Age Groups Section */}
      <section className="py-16 bg-gradient-to-br from-yellow-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cuidado por Edades
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cada etapa del crecimiento requiere cuidados específicos para una sonrisa saludable
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ageGroups.map((group, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{group.icon}</div>
                <div className="text-blue-600 font-semibold text-sm mb-2">{group.age}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {group.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {group.description}
                </p>
                <ul className="space-y-2 text-left">
                  {group.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start text-gray-600 text-sm">
                      <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mr-2 mt-2 flex-shrink-0"></div>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips for Parents */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Consejos para Padres
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Estrategias efectivas para establecer buenos hábitos de higiene dental en casa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {tips.map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-blue-100 to-teal-100 rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{tip.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {tip.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {tip.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Concerns */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Preocupaciones Comunes
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Respuestas a las dudas más frecuentes de los padres sobre la salud dental infantil
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {commonConcerns.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start space-x-4">
                  <div className="text-3xl">{item.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {item.concern}
                    </h3>
                    <p className="text-gray-600">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ¿Listo para la primera visita de tu hijo?
            </h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Agenda una cita y dale a tu hijo el mejor comienzo para una sonrisa saludable de por vida
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Primera Visita Gratis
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