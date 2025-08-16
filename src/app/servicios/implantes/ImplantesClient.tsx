'use client';

import { motion } from 'framer-motion';
import { 
  SparklesIcon,
  CogIcon,
  ShieldCheckIcon,
  ClockIcon,
  HeartIcon,
  UserGroupIcon,
  CheckIcon
} from '@heroicons/react/24/outline';

const benefits = [
  {
    icon: SparklesIcon,
    title: "Estética Natural",
    description: "Se ven y se sienten como tus propios dientes, integrándose perfectamente en tu sonrisa."
  },
  {
    icon: CogIcon,
    title: "Funcionalidad Completa",
    description: "Permiten masticar y hablar con total confianza, sin restricciones en tu dieta."
  },
  {
    icon: ShieldCheckIcon,
    title: "Preservación Ósea",
    description: "Estimulan el hueso maxilar, previniendo su reabsorción y el deterioro facial."
  },
  {
    icon: ClockIcon,
    title: "Durabilidad",
    description: "Con el cuidado adecuado, pueden durar toda la vida, siendo una inversión a largo plazo."
  },
  {
    icon: HeartIcon,
    title: "Comodidad",
    description: "Eliminan la incomodidad de las prótesis removibles y la necesidad de adhesivos."
  },
  {
    icon: UserGroupIcon,
    title: "Protección de Dientes Adyacentes",
    description: "No requieren tallar dientes sanos vecinos, a diferencia de los puentes tradicionales."
  }
];

const processSteps = [
  {
    step: "01",
    title: "Evaluación y Planificación 3D",
    description: "Examen exhaustivo, radiografías panorámicas y tomografía 3D para un diagnóstico preciso y una planificación milimétrica.",
    duration: "1-2 horas"
  },
  {
    step: "02",
    title: "Colocación del Implante",
    description: "Inserción quirúrgica del implante de titanio en el hueso, un procedimiento preciso y mínimamente invasivo.",
    duration: "30-60 minutos"
  },
  {
    step: "03",
    title: "Osteointegración",
    description: "Período de cicatrización donde el implante se fusiona con el hueso, asegurando una base sólida.",
    duration: "3-6 meses"
  },
  {
    step: "04",
    title: "Colocación de la Restauración",
    description: "Una vez integrado, se coloca el pilar y la corona o prótesis dental personalizada, diseñada para un ajuste perfecto.",
    duration: "2-3 semanas"
  }
];

const prosthesisTypes = [
  {
    title: "Corona Individual sobre Implante",
    description: "Para reemplazar un solo diente",
    icon: "👑"
  },
  {
    title: "Puente sobre Implantes",
    description: "Para reemplazar varios dientes contiguos",
    icon: "🌉"
  },
  {
    title: "Prótesis Completa sobre Implantes (All-on-4/6)",
    description: "Para reemplazar todos los dientes de una arcada, ofreciendo estabilidad y comodidad",
    icon: "😁"
  }
];

const faqs = [
  {
    question: "¿Soy candidato para implantes dentales?",
    answer: "La mayoría de las personas son candidatas, pero se requiere suficiente hueso. Una evaluación profesional determinará tu elegibilidad."
  },
  {
    question: "¿Es doloroso el procedimiento?",
    answer: "Se realiza bajo anestesia local, por lo que no sentirás dolor durante el procedimiento. Las molestias postoperatorias son mínimas y manejables."
  },
  {
    question: "¿Cuánto tiempo duran los implantes?",
    answer: "Con una buena higiene y revisiones regulares, los implantes pueden durar toda la vida."
  },
  {
    question: "¿Cuánto tiempo toma el proceso completo?",
    answer: "El proceso puede durar varios meses, incluyendo el tiempo de osteointegración, pero los resultados son permanentes."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6
    }
  }
};

export default function ImplantesClient() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Implantes Dentales
              <span className="block text-blue-600">de Última Generación</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Recupera tu sonrisa con implantes dentales que se ven, se sienten y funcionan como tus dientes naturales. 
              Tecnología avanzada para resultados duraderos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Agendar Consulta
              </button>
              <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Ver Casos de Éxito
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ventajas de los Implantes Dentales
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Los implantes dentales ofrecen la solución más avanzada y duradera para reemplazar dientes perdidos
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                    <IconComponent className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Proceso de Implante Dental
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Un procedimiento planificado paso a paso para garantizar los mejores resultados
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {step.step}
                  </div>
                  <div className="ml-4">
                    <div className="text-sm text-blue-600 font-medium">{step.duration}</div>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Types Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tipos de Prótesis sobre Implantes
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Soluciones personalizadas para cada necesidad
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {prosthesisTypes.map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl border border-blue-100 hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-6 text-center">{type.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">{type.title}</h3>
                <p className="text-gray-600 text-center">{type.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Preguntas Frecuentes
            </h2>
            <p className="text-lg text-gray-600">
              Resolvemos tus dudas sobre implantes dentales
            </p>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-sm"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <CheckIcon className="w-5 h-5 text-green-500 mr-3" />
                  {faq.question}
                </h3>
                <p className="text-gray-600 ml-8">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              ¿Listo para Recuperar tu Sonrisa?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Agenda una consulta gratuita y descubre cómo los implantes dentales pueden transformar tu vida
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                Agendar Consulta Gratuita
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Llamar Ahora
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}