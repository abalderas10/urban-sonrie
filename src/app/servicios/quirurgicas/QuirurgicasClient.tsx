'use client';

import { motion } from 'framer-motion';
import { ScissorsIcon, ShieldCheckIcon, HeartIcon, ClockIcon } from '@heroicons/react/24/outline';

const procedures = [
  {
    title: 'Extracciones Complejas',
    description: 'Extracción de muelas del juicio y dientes impactados con técnicas mínimamente invasivas.',
    icon: ScissorsIcon,
    price: 'Desde $200',
    duration: '45-90 min',
    recovery: '3-7 días',
    features: ['Sedación disponible', 'Mínimo dolor', 'Recuperación rápida'],
    color: 'red'
  },
  {
    title: 'Cirugía de Encías',
    description: 'Tratamiento quirúrgico de enfermedades periodontales avanzadas.',
    icon: HeartIcon,
    price: 'Desde $300',
    duration: '60-120 min',
    recovery: '1-2 semanas',
    features: ['Preserva dientes', 'Mejora salud', 'Técnicas avanzadas'],
    color: 'pink'
  },
  {
    title: 'Injertos Óseos',
    description: 'Regeneración ósea para preparar la colocación de implantes dentales.',
    icon: ShieldCheckIcon,
    price: 'Desde $500',
    duration: '90-150 min',
    recovery: '2-4 semanas',
    features: ['Regeneración ósea', 'Preparación implantes', 'Materiales biocompatibles'],
    color: 'blue'
  },
  {
    title: 'Cirugía Pre-protésica',
    description: 'Preparación de la boca para la colocación óptima de prótesis dentales.',
    icon: ClockIcon,
    price: 'Desde $250',
    duration: '60-90 min',
    recovery: '1-3 semanas',
    features: ['Mejor ajuste', 'Mayor comodidad', 'Resultados duraderos'],
    color: 'green'
  }
];

const benefits = [
  {
    title: 'Tecnología Avanzada',
    description: 'Utilizamos equipos de última generación para cirugías precisas y menos invasivas.',
    icon: '🔬'
  },
  {
    title: 'Sedación Consciente',
    description: 'Opciones de sedación para tu máxima comodidad durante el procedimiento.',
    icon: '😴'
  },
  {
    title: 'Recuperación Rápida',
    description: 'Técnicas que minimizan el trauma y aceleran el proceso de curación.',
    icon: '⚡'
  },
  {
    title: 'Seguimiento Personalizado',
    description: 'Cuidado post-operatorio detallado para garantizar una recuperación óptima.',
    icon: '👨‍⚕️'
  }
];

const preOperative = [
  {
    title: 'Evaluación Completa',
    description: 'Examen clínico, radiografías y análisis del caso.',
    icon: '📋'
  },
  {
    title: 'Plan Quirúrgico',
    description: 'Diseño detallado del procedimiento personalizado.',
    icon: '📐'
  },
  {
    title: 'Preparación del Paciente',
    description: 'Instrucciones pre-operatorias y medicación si es necesaria.',
    icon: '💊'
  }
];

const postOperative = [
  {
    title: 'Cuidados Inmediatos',
    description: 'Instrucciones detalladas para las primeras 24 horas.',
    points: ['Aplicar hielo 15 min cada hora', 'Tomar medicamentos según prescripción', 'Dieta líquida/blanda']
  },
  {
    title: 'Primeros Días',
    description: 'Cuidados durante la primera semana post-cirugía.',
    points: ['Enjuagues suaves con agua tibia', 'Evitar ejercicio intenso', 'No fumar ni beber alcohol']
  },
  {
    title: 'Seguimiento',
    description: 'Controles programados para monitorear la curación.',
    points: ['Cita de control a los 7 días', 'Retiro de suturas si es necesario', 'Evaluación de cicatrización']
  }
];

export default function QuirurgicasClient() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Cirugías Dentales
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-red-100"
            >
              Procedimientos quirúrgicos especializados con la más alta precisión y cuidado
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors">
                Consulta Especializada
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors">
                Ver Procedimientos
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Procedures Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Procedimientos Quirúrgicos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cirugías especializadas realizadas con tecnología de vanguardia y máxima precisión
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {procedures.map((procedure, index) => {
              const IconComponent = procedure.icon;
              const colorClasses: Record<string, string> = {
                red: 'bg-red-100 text-red-600 group-hover:bg-red-200',
                pink: 'bg-pink-100 text-pink-600 group-hover:bg-pink-200',
                blue: 'bg-blue-100 text-blue-600 group-hover:bg-blue-200',
                green: 'bg-green-100 text-green-600 group-hover:bg-green-200'
              };
              const buttonClasses: Record<string, string> = {
                red: 'bg-red-600 hover:bg-red-700',
                pink: 'bg-pink-600 hover:bg-pink-700',
                blue: 'bg-blue-600 hover:bg-blue-700',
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
                  <div className={`w-16 h-16 ${colorClasses[procedure.color]} rounded-full flex items-center justify-center mx-auto mb-6 transition-colors`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                    {procedure.title}
                  </h3>
                  <p className="text-gray-600 mb-6 text-center">
                    {procedure.description}
                  </p>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                    <div>
                      <p className="text-gray-500 text-sm">Precio</p>
                      <p className={`font-semibold text-${procedure.color}-600`}>{procedure.price}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Duración</p>
                      <p className="font-semibold">{procedure.duration}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Recuperación</p>
                      <p className="font-semibold">{procedure.recovery}</p>
                    </div>
                  </div>

                  <div className="border-t pt-4 mb-6">
                    <ul className="space-y-2">
                      {procedure.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-600">
                          <div className={`w-2 h-2 bg-${procedure.color}-600 rounded-full mr-3`}></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className={`w-full ${buttonClasses[procedure.color]} text-white py-3 rounded-lg font-semibold transition-colors`}>
                    Consultar
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-red-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué elegir nuestras cirugías?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Combinamos experiencia, tecnología y cuidado personalizado para resultados excepcionales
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

      {/* Pre-operative Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Preparación Pre-operatoria
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pasos importantes antes de tu cirugía para garantizar los mejores resultados
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {preOperative.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-6xl mb-4">{step.icon}</div>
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

      {/* Post-operative Care */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cuidados Post-operatorios
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Instrucciones detalladas para una recuperación exitosa y sin complicaciones
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {postOperative.map((care, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {care.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {care.description}
                  </p>
                  <ul className="space-y-2">
                    {care.points.map((point, pointIndex) => (
                      <li key={pointIndex} className="flex items-start text-gray-600">
                        <div className="w-2 h-2 bg-red-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                        <span className="text-sm">{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                ¿Necesitas una cirugía dental?
              </h2>
              <p className="text-xl mb-8 text-red-100 max-w-2xl mx-auto">
                Agenda tu consulta especializada y recibe un plan de tratamiento personalizado
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors">
                  Consulta Especializada
                </button>
                <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors">
                  Emergencias 24/7
                </button>
              </div>
              <div className="bg-red-700 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-2">Línea de Emergencias</h3>
                <p className="text-red-100 mb-2">Disponible 24 horas, 7 días a la semana</p>
                <p className="text-2xl font-bold">(555) 123-4567</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}