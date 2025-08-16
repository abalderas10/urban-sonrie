'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { CheckCircleIcon, HeartIcon, LightBulbIcon, UserGroupIcon } from '@heroicons/react/24/outline';

const teamMembers = [
  {
    name: "Dr. María González",
    role: "Directora Médica y Especialista en Implantología",
    bio: "Con más de 15 años de experiencia, la Dra. González es un referente en implantología. Su compromiso con la innovación y la atención centrada en el paciente la ha convertido en una líder en el campo de la odontología moderna.",
    image: "/team/dr-gonzalez.jpg"
  },
  {
    name: "Dr. Carlos Mendoza",
    role: "Especialista en Ortodoncia y Ortodoncia Invisible",
    bio: "Apasionado por crear sonrisas perfectas, el Dr. Mendoza se especializa en las técnicas más avanzadas de ortodoncia, incluyendo los alineadores transparentes, para ofrecer resultados estéticos y funcionales.",
    image: "/team/dr-mendoza.jpg"
  },
  {
    name: "Dra. Ana Rodríguez",
    role: "Especialista en Odontología Estética",
    bio: "La Dra. Rodríguez combina arte y ciencia para transformar sonrisas. Su experiencia en diseño de sonrisa 3D y blanqueamientos la convierte en la especialista ideal para lograr la estética dental que siempre soñaste.",
    image: "/team/dr-rodriguez.jpg"
  }
];

const technologies = [
  {
    title: "Tomógrafos 3D de Última Generación (CBCT)",
    description: "Diagnósticos ultra precisos para una planificación de tratamiento milimétrica.",
    icon: "🔬"
  },
  {
    title: "Escáneres Intraorales Digitales",
    description: "Impresiones cómodas y rápidas, sin pastas molestas.",
    icon: "📱"
  },
  {
    title: "Impresión 3D",
    description: "Fabricación de guías quirúrgicas y modelos precisos para tratamientos personalizados.",
    icon: "🖨️"
  },
  {
    title: "Tecnología Láser Dental",
    description: "Procedimientos menos invasivos, con menor sangrado y recuperación más rápida.",
    icon: "⚡"
  },
  {
    title: "Sistemas de Sedación Consciente",
    description: "Para una experiencia relajada y sin ansiedad.",
    icon: "😌"
  }
];

const facilities = [
  {
    title: "Recepción Moderna",
    description: "Un espacio acogedor diseñado para tu comodidad desde el primer momento.",
    image: "/facilities/reception.jpg"
  },
  {
    title: "Consultorios Equipados",
    description: "Salas de tratamiento con la última tecnología y máximo confort.",
    image: "/facilities/consultorio.jpg"
  },
  {
    title: "Área de Esterilización",
    description: "Protocolos de higiene y esterilización de nivel hospitalario.",
    image: "/facilities/esterilizacion.jpg"
  },
  {
    title: "Sala de Espera",
    description: "Un ambiente relajante mientras esperas tu cita.",
    image: "/facilities/sala-espera.jpg"
  }
];

export default function SobreNosotrosClient() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Sobre Urban Sonríe
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Conoce nuestra historia, nuestro equipo y la tecnología que nos convierte en líderes en odontología moderna
            </p>
          </motion.div>
        </div>
      </section>

      {/* Nuestra Historia y Filosofía */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-800">
                Nuestra Historia, Nuestra Pasión: La Filosofía Urban Sonríe
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                En Urban Sonríe, nuestra historia es la de un compromiso inquebrantable con la salud y el bienestar de nuestros pacientes. Fundada con la visión de transformar la experiencia dental, hemos crecido para convertirnos en un referente de excelencia, combinando la más avanzada tecnología con un trato humano y cercano.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Creemos que cada sonrisa tiene una historia que contar y merece ser cuidada con la máxima dedicación. Nuestra filosofía se basa en la empatía, la innovación constante y la búsqueda de la perfección en cada tratamiento, asegurando que te sientas seguro, cómodo y valorado en cada visita.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="bg-blue-50 p-8 rounded-lg">
                <HeartIcon className="w-24 h-24 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-center text-gray-800">
                  Cuidado con Pasión
                </h3>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Nuestro Equipo */}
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
              Conoce a Nuestros Expertos: El Corazón de Urban Sonríe
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Nuestro equipo es el pilar de Urban Sonríe. Profesionales altamente calificados, con una profunda vocación de servicio y una pasión compartida por la odontología. Cada miembro de nuestro equipo está comprometido con tu bienestar, ofreciéndote un trato personalizado y la más alta calidad en cada procedimiento.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition"
              >
                <div className="w-32 h-32 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <UserGroupIcon className="w-16 h-16 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tecnología de Vanguardia */}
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
              Innovación que Cuida tu Sonrisa: Nuestra Tecnología
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              En Urban Sonríe, la tecnología no es un lujo, es una herramienta esencial para ofrecerte diagnósticos precisos, tratamientos más eficientes y una experiencia más cómoda y segura. Hemos invertido en los equipos más avanzados para garantizar resultados excepcionales y minimizar cualquier molestia.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition"
              >
                <div className="text-4xl mb-4">{tech.icon}</div>
                <h3 className="text-lg font-semibold mb-3 text-gray-800">
                  {tech.title}
                </h3>
                <p className="text-gray-600">
                  {tech.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Nuestras Instalaciones */}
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
              Un Espacio Diseñado para tu Confort
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Desde el momento en que entras en Urban Sonríe, sentirás la diferencia. Nuestras instalaciones han sido diseñadas pensando en tu comodidad y tranquilidad. Espacios modernos, luminosos y acogedores, equipados con la última tecnología y pensados para que tu visita sea una experiencia placentera.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
              >
                <div className="h-48 bg-blue-100 flex items-center justify-center">
                  <LightBulbIcon className="w-16 h-16 text-blue-600" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">
                    {facility.title}
                  </h3>
                  <p className="text-gray-600">
                    {facility.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">
              ¿Listo para Conocer Urban Sonríe?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Agenda una cita y descubre por qué somos la mejor opción para el cuidado de tu sonrisa.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Agenda tu Cita
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}