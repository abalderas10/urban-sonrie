'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

export default function MembresiaClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const plans = [
    {
      name: 'Free',
      price: 'Gratis',
      period: '',
      description: 'Comienza tu cuidado dental sin costo inicial',
      features: [
        '1 Limpieza dental gratis',
        '1 Diagnóstico 360° con Tomografía (si es necesario)',
        'Suscripción a descuentos y promociones en tu correo'
      ],
      savings: 'Perfecto para comenzar',
      popular: false,
      color: 'from-teal-500 to-teal-600'
    },
    {
      name: 'Sonrisa Esencial',
      price: '$750',
      period: '/año',
      description: 'Para quienes buscan un cuidado dental completo y personalizado',
      features: [
        '2 Limpiezas Dentales Ultrasónicas al año',
        '2 Diagnósticos 360° con Tomografía (si es necesario)',
        '1 Blanqueamiento Dental con 20% de descuento',
        'Hasta 30% de descuento en resinas',
        '20% de descuento en endodoncias',
        '15% de descuento en ortodoncia e implantes'
      ],
      savings: 'Hasta $7,500 MXN al año',
      popular: false,
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Sonrisas en Familia',
      price: '$1,600',
      period: '/año',
      description: 'El bienestar bucal para toda tu familia, con beneficios para hasta 4 miembros',
      features: [
        '2 Limpiezas Dentales Ultrasónicas al año por miembro',
        '1 Diagnóstico 360° con Tomografía por miembro al año',
        'Hasta 35% de descuento en resinas',
        '25% de descuento en endodoncias',
        '20% de descuento en ortodoncia e implantes',
        '1 Blanqueamiento Dental con 25% de descuento por adulto',
        '20% de descuento en tratamientos de Odontopediatría'
      ],
      savings: 'Desde $20,000 hasta $35,000 MXN al año',
      popular: true,
      color: 'from-blue-500 to-teal-500'
    },
    {
      name: 'Sonrisas Corporativas',
      price: 'Cotización',
      period: 'personalizada',
      description: 'Un beneficio de alto valor para tus empleados, adaptado a las necesidades de tu empresa',
      features: [
        'Planes a medida según el tamaño de la empresa',
        'Jornadas de salud dental in-situ',
        'Precios preferenciales para grupos',
        'Beneficios extendidos a familiares directos',
        'Reportes de uso y satisfacción',
        'Coordinador empresarial dedicado'
      ],
      savings: 'Ahorro significativo para empresas',
      popular: false,
      color: 'from-teal-500 to-blue-500'
    }
  ];

  const faqs = [
    {
      question: '¿Cómo me inscribo en una membresía?',
      answer: 'Puedes inscribirte directamente en nuestra clínica Urban Sonríe Plaza Tlalne o contactándonos por teléfono al +52 55 4971 3883. Nuestro equipo te guiará en el proceso de selección del plan ideal para ti.'
    },
    {
      question: '¿Cuándo puedo empezar a usar mis beneficios?',
      answer: 'Tus beneficios están activos desde el momento en que tu membresía es confirmada. Podrás agendar tu primera limpieza dental ultrasónica inmediatamente.'
    },
    {
      question: '¿Las membresías cubren todos los tratamientos?',
      answer: 'Las membresías incluyen limpiezas y diagnósticos 360°, y ofrecen descuentos significativos en una amplia gama de tratamientos. Consulta los detalles específicos de cada plan para conocer los porcentajes de descuento.'
    },
    {
      question: '¿Puedo cambiar de plan de membresía?',
      answer: 'Sí, puedes solicitar un cambio de plan al finalizar tu período de membresía actual. Te ayudaremos a encontrar el plan que mejor se adapte a tus necesidades cambiantes.'
    },
    {
      question: '¿Qué pasa si no uso todos mis beneficios?',
      answer: 'Los beneficios de la membresía son anuales y no son acumulables. Te recomendamos aprovechar al máximo tu plan para mantener una salud dental óptima y maximizar tus ahorros.'
    },
    {
      question: '¿El plan familiar cubre a todos los miembros por igual?',
      answer: 'Sí, el plan "Sonrisas en Familia" cubre hasta 4 miembros con los mismos beneficios por persona, incluyendo descuentos especiales en odontopediatría para los más pequeños.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Planes de <span className="text-blue-600">Membresía</span>
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Elige el plan perfecto para ti y tu familia. Cuidado dental de calidad con beneficios exclusivos y precios accesibles.
          </motion.p>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                className={`relative bg-white rounded-2xl shadow-xl overflow-hidden ${
                  plan.popular ? 'ring-4 ring-blue-500 ring-opacity-50' : ''
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-center py-2 text-sm font-semibold">
                    Más Popular
                  </div>
                )}
                
                <div className={`h-32 bg-gradient-to-r ${plan.color} ${plan.popular ? 'mt-8' : ''}`}>
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center text-white">
                      <h3 className="text-2xl font-bold">{plan.name}</h3>
                      <p className="text-sm opacity-90">{plan.description}</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 lg:p-8">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600">{plan.period}</span>
                    {plan.savings && (
                      <div className="mt-2 text-sm text-green-600 font-semibold">
                        💰 {plan.savings}
                      </div>
                    )}
                  </div>
                  
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700 text-sm leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                    plan.popular 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}>
                    Elegir Plan
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Beneficios de ser miembro</h2>
            <p className="text-xl text-gray-600">Disfruta de ventajas exclusivas con cualquier plan de membresía</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '🦷',
                title: 'Atención Prioritaria',
                description: 'Citas preferenciales y menor tiempo de espera'
              },
              {
                icon: '💰',
                title: 'Descuentos Exclusivos',
                description: 'Hasta 25% de descuento en todos los tratamientos'
              },
              {
                icon: '📱',
                title: 'App Móvil',
                description: 'Gestiona tus citas y historial desde tu teléfono'
              },
              {
                icon: '🏥',
                title: 'Red de Especialistas',
                description: 'Acceso a nuestra red de especialistas certificados'
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Preguntas Frecuentes</h2>
            <p className="text-xl text-gray-600">Resolvemos tus dudas sobre nuestros planes de membresía</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <button
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="text-lg font-semibold text-gray-900">{faq.question}</span>
                  <ChevronDownIcon 
                    className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                      openFaq === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                
                {openFaq === index && (
                  <motion.div
                    className="px-6 pb-4"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-gray-600">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-4xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            ¿Listo para comenzar?
          </motion.h2>
          <motion.p 
            className="text-xl text-blue-100 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Únete a miles de pacientes satisfechos que ya disfrutan de los beneficios de nuestras membresías
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
              Agendar Consulta
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-300">
              Llamar Ahora
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}