'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CalendarIcon, UserIcon, ClockIcon } from '@heroicons/react/24/outline';

const BlogClient = () => {
  const blogPosts = [
    {
      id: 1,
      title: '5 Consejos para Mantener una Sonrisa Saludable',
      excerpt: 'Descubre los hábitos diarios que pueden transformar tu salud dental y mantener tu sonrisa radiante por años.',
      author: 'Dr. María González',
      date: '15 de Marzo, 2024',
      readTime: '5 min',
      category: 'Prevención',
      image: '/images/blog/consejos-sonrisa.jpg',
      href: '/blog/consejos-sonrisa-saludable'
    },
    {
      id: 2,
      title: 'Ortodoncia Invisible: Todo lo que Necesitas Saber',
      excerpt: 'Una guía completa sobre el tratamiento de ortodoncia invisible, sus beneficios y qué esperar durante el proceso.',
      author: 'Dr. Carlos Rodríguez',
      date: '10 de Marzo, 2024',
      readTime: '8 min',
      category: 'Tratamientos',
      image: '/images/blog/ortodoncia-invisible.jpg',
      href: '/blog/ortodoncia-invisible-guia'
    },
    {
      id: 3,
      title: 'Implantes Dentales: Recupera tu Sonrisa Completa',
      excerpt: 'Todo sobre los implantes dentales: proceso, beneficios y cómo pueden cambiar tu calidad de vida.',
      author: 'Dr. Ana Martínez',
      date: '5 de Marzo, 2024',
      readTime: '6 min',
      category: 'Implantes',
      image: '/images/blog/implantes-dentales.jpg',
      href: '/blog/implantes-dentales-guia'
    },
    {
      id: 4,
      title: 'La Importancia de las Revisiones Dentales Regulares',
      excerpt: 'Por qué las visitas regulares al dentista son clave para prevenir problemas mayores y mantener tu salud bucal.',
      author: 'Dr. Luis Hernández',
      date: '28 de Febrero, 2024',
      readTime: '4 min',
      category: 'Prevención',
      image: '/images/blog/revisiones-dentales.jpg',
      href: '/blog/revisiones-dentales-regulares'
    },
    {
      id: 5,
      title: 'Diseño de Sonrisa 3D: Visualiza tu Nueva Sonrisa',
      excerpt: 'Conoce cómo la tecnología 3D está revolucionando el diseño de sonrisas y permitiendo resultados predecibles.',
      author: 'Dr. Patricia López',
      date: '20 de Febrero, 2024',
      readTime: '7 min',
      category: 'Tecnología',
      image: '/images/blog/diseno-sonrisa-3d.jpg',
      href: '/blog/diseno-sonrisa-3d'
    },
    {
      id: 6,
      title: 'Cuidado Dental en Niños: Guía para Padres',
      excerpt: 'Consejos esenciales para cuidar la salud dental de tus hijos desde temprana edad y crear buenos hábitos.',
      author: 'Dra. Carmen Ruiz',
      date: '15 de Febrero, 2024',
      readTime: '6 min',
      category: 'Odontopediatría',
      image: '/images/blog/cuidado-dental-ninos.jpg',
      href: '/blog/cuidado-dental-ninos'
    }
  ];

  const categories = [
    'Todos',
    'Prevención',
    'Tratamientos',
    'Implantes',
    'Tecnología',
    'Odontopediatría'
  ];

  const featuredPost = blogPosts[0];
  const regularPosts = blogPosts.slice(1);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-500 text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Blog de Salud Dental
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Mantente informado con los últimos consejos, tratamientos y noticias 
              del mundo de la odontología moderna.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Artículo Destacado
            </h2>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="bg-gray-200 h-64 lg:h-auto flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-xl">📝</span>
                    </div>
                    <p className="text-gray-600">Imagen del artículo</p>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      {featuredPost.category}
                    </span>
                    <div className="flex items-center text-gray-500 text-sm">
                      <CalendarIcon className="w-4 h-4 mr-1" />
                      {featuredPost.date}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {featuredPost.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <UserIcon className="w-4 h-4 mr-1" />
                        {featuredPost.author}
                      </div>
                      <div className="flex items-center">
                        <ClockIcon className="w-4 h-4 mr-1" />
                        {featuredPost.readTime}
                      </div>
                    </div>
                    <Link
                      href={featuredPost.href}
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
                    >
                      Leer Más
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 rounded-full border border-gray-300 text-gray-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {regularPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="bg-gray-200 h-48 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-white font-bold">📄</span>
                    </div>
                    <p className="text-gray-600 text-sm">Imagen del artículo</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                    <div className="flex items-center text-gray-500 text-xs">
                      <ClockIcon className="w-3 h-3 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-xs text-gray-500">
                      <UserIcon className="w-3 h-3 mr-1" />
                      {post.author}
                    </div>
                    <Link
                      href={post.href}
                      className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors duration-300"
                    >
                      Leer Más →
                    </Link>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <div className="flex items-center text-xs text-gray-500">
                      <CalendarIcon className="w-3 h-3 mr-1" />
                      {post.date}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">
              Mantente Informado
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Suscríbete a nuestro newsletter y recibe los últimos consejos de salud dental 
              directamente en tu correo.
            </p>
            <div className="max-w-md mx-auto flex">
              <input
                type="email"
                placeholder="Tu email"
                className="flex-1 px-4 py-3 rounded-l-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-teal-500 hover:bg-teal-600 px-6 py-3 rounded-r-lg font-semibold transition-colors duration-300">
                Suscribirse
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default BlogClient;