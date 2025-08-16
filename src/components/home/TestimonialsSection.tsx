'use client';

import { motion } from 'framer-motion';
import { StarIcon } from '@heroicons/react/24/solid';
import { ChatBubbleLeftIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

const TestimonialsSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'María Elena R.',
      age: 34,
      treatment: 'Ortodoncia Invisible',
      rating: 5,
      text: 'Después de 8 meses con Invisalign en Urban Sonríe Plaza Tlalne, mi sonrisa cambió completamente. El Dr. y su equipo fueron excepcionales durante todo el proceso.',
      image: '/testimonials/maria.jpg',
      beforeAfter: true,
    },
    {
      name: 'Roberto S.',
      age: 52,
      treatment: 'Implantes Dentales',
      rating: 5,
      text: 'Perdí 3 molares y pensé que nunca volvería a comer normal. Los implantes de Urban Sonríe me devolvieron la funcionalidad completa. Excelente atención en Tlalnepantla.',
      image: '/testimonials/roberto.jpg',
      beforeAfter: true,
    },
    {
      name: 'Carmen L.',
      age: 29,
      treatment: 'Diseño de Sonrisa',
      rating: 5,
      text: 'Mi sonrisa era muy desigual y me daba pena sonreír en fotos. Con las carillas de porcelana en Urban Sonríe logré la sonrisa que siempre soñé. ¡Súper recomendado!',
      image: '/testimonials/carmen.jpg',
      beforeAfter: true,
    },
    {
      name: 'Alejandro M.',
      age: 41,
      treatment: 'Rehabilitación Oral',
      rating: 5,
      text: 'Tenía varios problemas dentales acumulados. El plan integral de Urban Sonríe Plaza Tlalne resolvió todo en 6 meses. Ahora puedo sonreír sin preocupaciones.',
      image: '/testimonials/alejandro.jpg',
      beforeAfter: true,
    },
    {
      name: 'Gabriela T.',
      age: 26,
      treatment: 'Blanqueamiento Dental',
      rating: 5,
      text: 'El blanqueamiento láser fue increíble. En una sola sesión mis dientes quedaron 8 tonos más blancos. El personal es muy profesional y las instalaciones impecables.',
      image: '/testimonials/gabriela.jpg',
      beforeAfter: false,
    },
  ];

  const stats = [
    { number: '4.9/5', label: 'Calificación Promedio', icon: '⭐' },
    { number: '98%', label: 'Recomendarían Urban Sonríe', icon: '👍' },
    { number: '5000+', label: 'Reseñas Positivas', icon: '💬' },
    { number: '15+', label: 'Años de Confianza', icon: '🏆' },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Lo que{' '}
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Nuestros Pacientes Dicen
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            Miles de sonrisas transformadas y vidas cambiadas. Descubre por qué nuestros pacientes 
            nos recomiendan y confían en nosotros para su salud dental.
          </motion.p>
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Content */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <ChatBubbleLeftIcon className="w-12 h-12 text-blue-500 mb-6" />
                  <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8">
                    "{testimonials[activeTestimonial].text}"
                  </blockquote>
                  
                  <div className="flex items-center space-x-1 mb-6">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                      <StarIcon key={i} className="w-6 h-6 text-yellow-400" />
                    ))}
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {testimonials[activeTestimonial].name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">
                        {testimonials[activeTestimonial].name}
                      </h4>
                      <p className="text-gray-600">
                        {testimonials[activeTestimonial].age} años • {testimonials[activeTestimonial].treatment}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Image */}
              <div className="bg-gradient-to-br from-blue-100 to-teal-100 p-8 md:p-12 flex items-center justify-center">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  <div className="w-48 h-48 bg-white rounded-full shadow-lg flex items-center justify-center mb-6">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <span className="text-white font-bold text-2xl">
                          {testimonials[activeTestimonial].name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <p className="text-gray-600 font-medium">Paciente Satisfecho</p>
                    </div>
                  </div>
                  {testimonials[activeTestimonial].beforeAfter && (
                    <div className="bg-white rounded-2xl p-4 shadow-lg">
                      <p className="text-sm text-gray-600 mb-2">Antes y Después</p>
                      <div className="flex space-x-2">
                        <div className="w-16 h-12 bg-gray-200 rounded"></div>
                        <div className="w-16 h-12 bg-gradient-to-r from-blue-200 to-teal-200 rounded"></div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonial Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center space-x-4 mb-16"
        >
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveTestimonial(index)}
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                index === activeTestimonial
                  ? 'bg-gradient-to-r from-blue-600 to-teal-500 scale-125'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </motion.div>

        {/* Additional Testimonials Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.text.substring(0, 120)}..."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.treatment}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Números que hablan por sí solos
            </h3>
            <p className="text-xl opacity-90">
              La satisfacción de nuestros pacientes es nuestra mejor carta de presentación
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <motion.div
                  className="text-4xl mb-2"
                  whileHover={{ scale: 1.2 }}
                  transition={{ duration: 0.3 }}
                >
                  {stat.icon}
                </motion.div>
                <motion.div
                  className="text-3xl md:text-4xl font-bold mb-2"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  {stat.number}
                </motion.div>
                <p className="opacity-90">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;