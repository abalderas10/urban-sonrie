'use client';

import { motion } from 'framer-motion';
import { HeartIcon, ClockIcon, ShieldCheckIcon, StarIcon, ExclamationTriangleIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

const benefits = [
  {
    icon: HeartIcon,
    title: 'Salvamos tu Diente',
    description: 'Preservamos tu diente natural evitando la extracción y manteniendo tu sonrisa completa.'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Sin Dolor',
    description: 'Utilizamos anestesia local y técnicas modernas para un tratamiento completamente indoloro.'
  },
  {
    icon: ClockIcon,
    title: 'Tratamiento Rápido',
    description: 'La mayoría de casos se resuelven en 1-2 sesiones con tecnología de última generación.'
  },
  {
    icon: StarIcon,
    title: 'Alta Tasa de Éxito',
    description: 'Más del 95% de éxito en nuestros tratamientos de endodoncia con seguimiento a largo plazo.'
  }
];

const symptoms = [
  'Dolor intenso al morder o masticar',
  'Sensibilidad prolongada al calor o frío',
  'Decoloración del diente',
  'Hinchazón en las encías cercanas',
  'Dolor de diente persistente',
  'Sensibilidad al tacto'
];

const process = [
  {
    step: '1',
    title: 'Diagnóstico',
    description: 'Examen clínico y radiografías para evaluar el estado del diente y la infección.',
    duration: '30 min'
  },
  {
    step: '2',
    title: 'Anestesia',
    description: 'Aplicación de anestesia local para garantizar un tratamiento completamente sin dolor.',
    duration: '10 min'
  },
  {
    step: '3',
    title: 'Acceso',
    description: 'Creación de una pequeña abertura en la corona del diente para acceder a la pulpa.',
    duration: '15 min'
  },
  {
    step: '4',
    title: 'Limpieza',
    description: 'Remoción cuidadosa del tejido pulpar infectado y limpieza de los conductos.',
    duration: '45 min'
  },
  {
    step: '5',
    title: 'Sellado',
    description: 'Relleno y sellado de los conductos con material biocompatible.',
    duration: '30 min'
  },
  {
    step: '6',
    title: 'Restauración',
    description: 'Colocación de una corona o empaste para restaurar la función del diente.',
    duration: '45 min'
  }
];

const faqs = [
  {
    question: '¿Es doloroso el tratamiento de endodoncia?',
    answer: 'No, el tratamiento se realiza bajo anestesia local, por lo que no sentirás dolor durante el procedimiento. Después del tratamiento, puede haber una ligera molestia que se controla fácilmente con analgésicos.'
  },
  {
    question: '¿Cuánto tiempo dura el tratamiento?',
    answer: 'La mayoría de tratamientos se completan en 1-2 sesiones de 60-90 minutos cada una, dependiendo de la complejidad del caso.'
  },
  {
    question: '¿Cuánto dura un diente con endodoncia?',
    answer: 'Con el cuidado adecuado y una corona protectora, un diente tratado con endodoncia puede durar toda la vida.'
  },
  {
    question: '¿Puedo comer normalmente después del tratamiento?',
    answer: 'Recomendamos evitar masticar del lado tratado hasta que se coloque la restauración final. Una vez completado el tratamiento, podrás comer normalmente.'
  }
];

export default function EndodonciaClient() {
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
              Endodoncia
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-blue-100"
            >
              Salvamos tu diente natural con tratamientos de conducto sin dolor y altamente efectivos
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Consulta de Emergencia
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Más Información
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What is Endodontics Section */}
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
                  ¿Qué es la Endodoncia?
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  La endodoncia, también conocida como tratamiento de conducto, es un procedimiento dental que trata la pulpa infectada o dañada del interior del diente.
                </p>
                <p className="text-lg text-gray-600 mb-8">
                  Este tratamiento permite salvar dientes que de otra manera tendrían que ser extraídos, preservando tu sonrisa natural y evitando la necesidad de implantes o prótesis.
                </p>
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-blue-800 mb-4 flex items-center">
                    <ExclamationTriangleIcon className="w-6 h-6 mr-2" />
                    ¿Cuándo necesitas endodoncia?
                  </h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {symptoms.map((symptom, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                        <span className="text-gray-700">{symptom}</span>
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
                <span className="text-blue-600 font-semibold text-lg">Imagen de Endodoncia</span>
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
              Ventajas de la Endodoncia
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubre por qué la endodoncia es la mejor opción para salvar tu diente natural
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

      {/* Process Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Proceso del Tratamiento
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un procedimiento paso a paso diseñado para tu comodidad y los mejores resultados
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {process.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-lg font-bold mr-4">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {step.title}
                      </h3>
                      <span className="text-sm text-blue-600 font-medium">
                        {step.duration}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Preguntas Frecuentes
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Resolvemos las dudas más comunes sobre el tratamiento de endodoncia
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-lg p-6"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-600 mr-2" />
                  {faq.question}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ¿Tienes dolor dental?
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              No esperes más. Agenda una consulta de emergencia y alivia tu dolor hoy mismo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                 Consulta de Emergencia
               </button>
               <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Llamar Ahora: +52 55 1234 5678
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}