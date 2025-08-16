'use client';

import { motion } from 'framer-motion';
import { 
  CheckIcon, 
  ClockIcon, 
  EyeSlashIcon, 
  SparklesIcon,
  UserGroupIcon,
  CogIcon
} from '@heroicons/react/24/outline';

const benefits = [
  {
    icon: EyeSlashIcon,
    title: "Prácticamente Invisible",
    description: "Los alineadores transparentes son casi imperceptibles, permitiéndote sonreír con confianza durante todo el tratamiento."
  },
  {
    icon: ClockIcon,
    title: "Removible y Cómodo",
    description: "Puedes quitártelos para comer, beber y cepillarte los dientes, manteniendo tu rutina de higiene habitual."
  },
  {
    icon: SparklesIcon,
    title: "Resultados Predecibles",
    description: "Con tecnología 3D, podrás ver el resultado final antes de comenzar el tratamiento."
  },
  {
    icon: CogIcon,
    title: "Menos Molestias",
    description: "Sin brackets ni alambres que puedan causar irritación en encías y mejillas."
  }
];

const processSteps = [
  {
    step: "01",
    title: "Consulta y Diagnóstico",
    description: "Evaluamos tu caso con escáner 3D y radiografías digitales para crear un plan personalizado.",
    duration: "1 hora"
  },
  {
    step: "02",
    title: "Diseño Digital 3D",
    description: "Creamos una simulación digital que te muestra cómo se verá tu sonrisa al final del tratamiento.",
    duration: "1 semana"
  },
  {
    step: "03",
    title: "Fabricación de Alineadores",
    description: "Producimos tus alineadores personalizados con la más alta precisión y calidad.",
    duration: "2-3 semanas"
  },
  {
    step: "04",
    title: "Inicio del Tratamiento",
    description: "Te entregamos tus primeros alineadores y te enseñamos cómo usarlos correctamente.",
    duration: "30 minutos"
  },
  {
    step: "05",
    title: "Seguimiento Regular",
    description: "Citas de control cada 6-8 semanas para monitorear el progreso y entregar nuevos alineadores.",
    duration: "6-18 meses"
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

export default function OrtodonciaInvisibleClient() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-teal-700 text-white py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Ortodoncia Invisible
              </h1>
              <p className="text-xl mb-8 leading-relaxed">
                Transforma tu sonrisa de manera discreta y cómoda con nuestros alineadores transparentes de última generación. 
                La solución perfecta para adultos y adolescentes que buscan resultados excepcionales sin comprometer su estilo de vida.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
                >
                  Agenda tu Consulta
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
                >
                  Ver Casos de Éxito
                </motion.button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
                <div className="bg-white w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <EyeSlashIcon className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Prácticamente Invisible</h3>
                <p className="text-blue-100">
                  Nadie notará que llevas ortodoncia. Sonríe con confianza desde el primer día.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-800">
              ¿Por Qué Elegir Ortodoncia Invisible?
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Descubre las ventajas que hacen de la ortodoncia invisible la opción preferida por miles de pacientes en todo el mundo.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="text-center group"
                >
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition">
                    <IconComponent className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Proceso en Urban Sonríe */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-6 text-gray-800">
              Nuestro Proceso Paso a Paso
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              En Urban Sonríe, hemos perfeccionado cada etapa del tratamiento para garantizar resultados excepcionales y una experiencia cómoda.
            </p>
          </motion.div>

          <div className="space-y-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="lg:w-1/2">
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mr-4">
                        {step.step}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">
                          {step.title}
                        </h3>
                        <span className="text-blue-600 font-medium">
                          Duración: {step.duration}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-600">
                      {step.description}
                    </p>
                  </div>
                </div>
                
                <div className="lg:w-1/2">
                  <div className="bg-blue-100 rounded-lg h-64 flex items-center justify-center">
                    <div className="text-center">
                      <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold text-xl">{step.step}</span>
                      </div>
                      <p className="text-blue-800 font-medium">
                        Imagen ilustrativa del {step.title.toLowerCase()}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidatos Ideales */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-800">
                ¿Eres Candidato para Ortodoncia Invisible?
              </h2>
              <p className="text-gray-600 mb-6">
                La ortodoncia invisible es ideal para una amplia variedad de casos. Descubre si es la solución perfecta para ti.
              </p>
              
              <div className="space-y-4">
                {[
                  "Apiñamiento dental leve a moderado",
                  "Espacios entre dientes (diastemas)",
                  "Sobremordida o submordida",
                  "Mordida cruzada",
                  "Dientes rotados",
                  "Recidiva post-ortodoncia"
                ].map((condition, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center"
                  >
                    <CheckIcon className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{condition}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-blue-50 rounded-lg p-8"
            >
              <div className="text-center">
                <UserGroupIcon className="w-16 h-16 text-blue-600 mx-auto mb-6" />
                <h3 className="text-2xl font-semibold mb-4 text-gray-800">
                  Evaluación Gratuita
                </h3>
                <p className="text-gray-600 mb-6">
                  Agenda una consulta sin costo para determinar si la ortodoncia invisible es adecuada para tu caso específico.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Agendar Evaluación
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">
              Comienza tu Transformación Hoy
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Miles de pacientes ya han transformado su sonrisa con ortodoncia invisible. 
              Es tu turno de sonreír con confianza.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Agenda tu Consulta
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
              >
                WhatsApp: +52 55 1234 5678
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}