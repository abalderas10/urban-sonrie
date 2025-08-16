'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  SparklesIcon, 
  AdjustmentsHorizontalIcon, 
  CogIcon, 
  HeartIcon, 
  WrenchScrewdriverIcon, 
  FaceSmileIcon 
} from '@heroicons/react/24/outline';

const serviceCategories = [
  {
    title: "Transforma tu Sonrisa",
    description: "Desde blanqueamientos hasta diseño de sonrisa 3D, logramos la estética que siempre soñaste.",
    icon: SparklesIcon,
    href: "/servicios/estetica",
    color: "bg-pink-500",
    lightColor: "bg-pink-50"
  },
  {
    title: "Alinea tu Futuro",
    description: "Soluciones discretas y efectivas para una mordida perfecta, incluyendo ortodoncia invisible.",
    icon: AdjustmentsHorizontalIcon,
    href: "/servicios/ortodoncia",
    color: "bg-blue-500",
    lightColor: "bg-blue-50"
  },
  {
    title: "Recupera la Funcionalidad",
    description: "Implantes dentales y prótesis de última generación para restaurar dientes perdidos.",
    icon: CogIcon,
    href: "/servicios/rehabilitacion",
    color: "bg-green-500",
    lightColor: "bg-green-50"
  },
  {
    title: "Cuida tu Salud Diaria",
    description: "Limpiezas, revisiones y tratamientos generales para mantener tu boca sana.",
    icon: HeartIcon,
    href: "/servicios/general",
    color: "bg-red-500",
    lightColor: "bg-red-50"
  },
  {
    title: "Atención Especializada",
    description: "Cirugía maxilofacial y endodoncia con la precisión y seguridad que necesitas.",
    icon: WrenchScrewdriverIcon,
    href: "/servicios/quirurgicas",
    color: "bg-teal-500",
    lightColor: "bg-teal-50"
  },
  {
    title: "Sonrisas Pequeñas, Grandes Cuidados",
    description: "Atención dental especializada para los más pequeños de la familia.",
    icon: FaceSmileIcon,
    href: "/servicios/odontopediatria",
    color: "bg-yellow-500",
    lightColor: "bg-yellow-50"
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

export default function ServiciosClient() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 to-teal-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Nuestros Servicios Dentales
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-blue-100"
            >
              Soluciones integrales para tu salud bucal con tecnología de vanguardia
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                onClick={() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Ver Servicios
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Agenda tu Consulta
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="servicios" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              Especialidades que Transforman Sonrisas
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Cada tratamiento está diseñado para brindarte la mejor experiencia y resultados excepcionales
            </motion.p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {serviceCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group"
                >
                  <Link href={category.href}>
                    <div className={`relative overflow-hidden rounded-2xl ${category.lightColor} p-8 h-full transition-all duration-300 hover:shadow-2xl hover:scale-105 cursor-pointer border border-gray-100`}>
                      <div className={`absolute top-0 right-0 w-32 h-32 ${category.color} rounded-full -translate-y-16 translate-x-16 opacity-10 group-hover:opacity-20 transition-opacity`}></div>
                      
                      <div className={`w-16 h-16 ${category.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                        {category.title}
                      </h3>
                      
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {category.description}
                      </p>
                      
                      <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform">
                        <span>Conocer más</span>
                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ¿Listo para Transformar tu Sonrisa?
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Nuestro equipo de especialistas está aquí para ayudarte a lograr la sonrisa de tus sueños
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacto">
                <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors w-full sm:w-auto">
                  Agenda tu Consulta
                </button>
              </Link>
              <Link href="/membresias">
                <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors w-full sm:w-auto">
                  Ver Membresías
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            >
              ¿Por Qué Elegir Urban Sonríe?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Combinamos experiencia, tecnología y un enfoque humano para brindarte la mejor atención dental
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <SparklesIcon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Tecnología Avanzada</h3>
              <p className="text-gray-600">Equipos de última generación para diagnósticos precisos y tratamientos efectivos</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <HeartIcon className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Atención Personalizada</h3>
              <p className="text-gray-600">Cada tratamiento está diseñado específicamente para tus necesidades únicas</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <WrenchScrewdriverIcon className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Especialistas Certificados</h3>
              <p className="text-gray-600">Equipo de profesionales con años de experiencia y formación continua</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}