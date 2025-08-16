'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  PhoneIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  MapPinIcon,
  ClockIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline';

const CTASection = () => {
  const contactMethods = [
    {
      icon: PhoneIcon,
      title: 'Llámanos',
      description: 'Atención inmediata',
      action: '+52 55 4971 3883',
      href: 'tel:+525549713883',
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
    },
    {
      icon: ChatBubbleLeftRightIcon,
      title: 'WhatsApp',
      description: 'Respuesta rápida',
      action: 'Enviar mensaje',
      href: 'https://wa.me/525549713883',
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
    },
    {
      icon: CalendarDaysIcon,
      title: 'Agendar Online',
      description: 'Disponibilidad 24/7',
      action: 'Reservar cita',
      href: '/contacto',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100',
    },
  ];

  const benefits = [
    'Consulta inicial gratuita',
    'Diagnóstico completo incluido',
    'Plan de tratamiento personalizado',
    'Financiamiento disponible',
    'Garantía en todos los tratamientos',
    'Seguimiento post-tratamiento',
  ];

  return (
    <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Invierte en tu Sonrisa,{' '}
            <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
              Ahorra en tu Bolsillo
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            Descubre nuestras membresías dentales y accede a beneficios exclusivos y descuentos en todos nuestros tratamientos.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/membresias"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-lg group"
              >
                <CalendarDaysIcon className="mr-3 w-6 h-6" />
                Conoce Nuestras Membresías
                <ArrowRightIcon className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href="tel:+525512345678"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300 text-lg"
              >
                <PhoneIcon className="mr-3 w-6 h-6" />
                Llamar Ahora
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Contact Methods */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {contactMethods.map((method, index) => {
            const IconComponent = method.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Link href={method.href} className="block">
                  <div className="bg-gray-800 rounded-3xl p-8 text-center hover:bg-gray-700 transition-all duration-300 border border-gray-700 hover:border-gray-600">
                    <motion.div
                      className={`w-16 h-16 bg-gradient-to-r ${method.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <IconComponent className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-bold mb-2">{method.title}</h3>
                    <p className="text-gray-400 mb-4">{method.description}</p>
                    <p className="text-blue-400 font-semibold group-hover:text-blue-300 transition-colors duration-300">
                      {method.action}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Benefits & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-8">
              ¿Qué incluye tu{' '}
              <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                consulta gratuita?
              </span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-teal-400 rounded-full flex-shrink-0"></div>
                  <span className="text-gray-300">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gray-800 rounded-3xl p-8 border border-gray-700"
          >
            <h3 className="text-2xl font-bold mb-6">Información de Contacto</h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPinIcon className="w-6 h-6 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Ubicación</h4>
                  <p className="text-gray-400">
                    Av Sor Juana Inés de La Cruz 280<br />
                    Piso 1 Local I02, San Lorenzo<br />
                    54033 Tlalnepantla, Méx., Mexico
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <ClockIcon className="w-6 h-6 text-teal-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Horarios</h4>
                  <p className="text-gray-400">
                    Lun - Vie: 8:00 AM - 6:00 PM<br />
                    Sáb: 9:00 AM - 2:00 PM<br />
                    Dom: Emergencias únicamente
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <PhoneIcon className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-1">Teléfonos</h4>
                  <p className="text-gray-400">
                    Principal: +52 55 1234 5678<br />
                    Emergencias: +52 55 1234 5679<br />
                    WhatsApp: +52 55 1234 5678
                  </p>
                </div>
              </div>
            </div>
            
            <motion.div
              className="mt-8 pt-6 border-t border-gray-700"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Link
                href="/contacto"
                className="block w-full text-center py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300"
              >
                Ver Mapa y Direcciones
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Emergency Notice */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-red-600 to-orange-500 rounded-2xl p-6 inline-block">
            <h4 className="text-xl font-bold mb-2">🚨 Emergencias Dentales 24/7</h4>
            <p className="mb-4">¿Dolor dental severo? ¿Trauma dental? Te atendemos inmediatamente.</p>
            <a
              href="tel:+12345678901"
              className="inline-flex items-center px-6 py-3 bg-white text-red-600 font-bold rounded-full hover:shadow-lg transition-all duration-300"
            >
              <PhoneIcon className="mr-2 w-5 h-5" />
              Llamar Emergencia: +1 (234) 567-8901
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;