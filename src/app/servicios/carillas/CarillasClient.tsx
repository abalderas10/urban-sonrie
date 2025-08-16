'use client';

import { motion } from 'framer-motion';
import { SparklesIcon, ClockIcon, ShieldCheckIcon, StarIcon, PaintBrushIcon, CubeIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

const benefits = [
  {
    icon: SparklesIcon,
    title: 'Sonrisa Natural',
    description: 'Resultados que imitan perfectamente la apariencia de dientes naturales.'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Resistentes y Duraderas',
    description: 'Las carillas de porcelana pueden durar entre 10-15 años con el cuidado adecuado.'
  },
  {
    icon: PaintBrushIcon,
    title: 'Diseño Personalizado',
    description: 'Cada carilla se diseña específicamente para tu sonrisa y características faciales.'
  },
  {
    icon: CubeIcon,
    title: 'Mínimamente Invasivo',
    description: 'Preservamos la mayor cantidad posible de estructura dental natural.'
  }
];

const carillasTypes = [
  {
    name: 'Carillas de Porcelana',
    duration: '2-3 semanas',
    sessions: '2-3 visitas',
    durability: '10-15 años',
    price: 'Desde $800',
    features: [
      'Máxima resistencia a manchas',
      'Apariencia más natural',
      'Mayor durabilidad',
      'Resistencia superior',
      'Translucidez natural'
    ],
    ideal: 'Perfectas para transformaciones completas'
  },
  {
    name: 'Carillas de Composite',
    duration: '1 día',
    sessions: '1 visita',
    durability: '5-7 años',
    price: 'Desde $400',
    features: [
      'Aplicación en una sola sesión',
      'Reparación fácil si se dañan',
      'Costo más accesible',
      'Reversible',
      'Menos desgaste dental'
    ],
    ideal: 'Ideales para correcciones menores'
  }
];

const beforeAfter = [
  {
    id: 1,
    patientName: 'Laura Fernández',
    age: 32,
    treatment: '8 Carillas de Porcelana',
    description: 'Corrección de espacios y forma dental'
  },
  {
    id: 2,
    patientName: 'Miguel Torres',
    age: 28,
    treatment: '6 Carillas de Composite',
    description: 'Reparación de dientes fracturados'
  },
  {
    id: 3,
    patientName: 'Carmen López',
    age: 45,
    treatment: '10 Carillas de Porcelana',
    description: 'Rejuvenecimiento completo de sonrisa'
  }
];

const problems = [
  'Dientes descoloridos o manchados',
  'Dientes fracturados o astillados',
  'Espacios entre dientes',
  'Dientes desalineados levemente',
  'Dientes desgastados',
  'Forma dental irregular'
];

export default function CarillasClient() {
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
              Carillas Dentales
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-blue-100"
            >
              Transforma tu sonrisa con carillas de porcelana y composite. Resultados naturales y duraderos.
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

      {/* What are Veneers Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  ¿Qué son las Carillas Dentales?
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Las carillas dentales son láminas ultrafinas que se adhieren a la superficie frontal de los dientes para mejorar su apariencia. Son una solución estética versátil que puede corregir múltiples problemas dentales.
                </p>
                <p className="text-lg text-gray-600 mb-8">
                  Fabricadas en porcelana o composite, las carillas se diseñan específicamente para cada paciente, garantizando un resultado natural y armonioso con su sonrisa.
                </p>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Problemas que solucionan:
                  </h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {problems.map((problem, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                        <span className="text-gray-700">{problem}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-square bg-gradient-to-br from-blue-100 to-teal-100 rounded-2xl flex items-center justify-center">
              <span className="text-blue-600 font-semibold text-lg">Imagen de Carillas</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ventajas de las Carillas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubre por qué las carillas son la opción preferida para transformar sonrisas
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
                className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow"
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

      {/* Types Comparison */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tipos de Carillas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Elige el tipo de carilla que mejor se adapte a tus necesidades y presupuesto
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {carillasTypes.map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white border-2 border-gray-200 rounded-lg p-8 hover:border-blue-300 hover:shadow-lg transition-all"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {type.name}
                </h3>
                <p className="text-blue-600 font-semibold mb-6">
                  {type.ideal}
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <span className="text-gray-600 text-sm">Tiempo:</span>
                    <p className="font-semibold">{type.duration}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Visitas:</span>
                    <p className="font-semibold">{type.sessions}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Duración:</span>
                    <p className="font-semibold">{type.durability}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Precio:</span>
                    <p className="font-semibold text-blue-600">{type.price}</p>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Características:</h4>
                  <ul className="space-y-2">
                    {type.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-600">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Más Información
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Cases */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Casos de Éxito
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mira las increíbles transformaciones que hemos logrado con carillas dentales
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
                <div className="aspect-video bg-gradient-to-br from-blue-200 to-teal-200 flex items-center justify-center">
                <span className="text-blue-700 font-semibold">Antes / Después</span>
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
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Proceso del Tratamiento
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un proceso cuidadoso y personalizado para obtener los mejores resultados
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-5 gap-6">
              {[
                {
                  step: '1',
                  title: 'Consulta',
                  description: 'Evaluación completa y diseño de sonrisa digital'
                },
                {
                  step: '2',
                  title: 'Preparación',
                  description: 'Preparación mínima del diente y toma de impresiones'
                },
                {
                  step: '3',
                  title: 'Fabricación',
                  description: 'Creación personalizada en laboratorio especializado'
                },
                {
                  step: '4',
                  title: 'Prueba',
                  description: 'Verificación de ajuste, color y forma'
                },
                {
                  step: '5',
                  title: 'Cementado',
                  description: 'Adhesión permanente y pulido final'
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
              ¿Listo para tu nueva sonrisa?
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Agenda tu consulta gratuita y descubre cómo las carillas pueden transformar tu sonrisa
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Consulta Gratuita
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