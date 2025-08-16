import { Metadata } from 'next';

interface PageMetadata {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
}

const baseUrl = 'https://urban-sonrie.com';
const defaultImage = '/images/og-image.jpg';

export function generateMetadata({
  title,
  description,
  keywords = [],
  image = defaultImage,
  url = baseUrl
}: PageMetadata): Metadata {
  const fullTitle = title.includes('Urban Sonríe') ? title : `${title} | Urban Sonríe`;
  const fullUrl = url.startsWith('http') ? url : `${baseUrl}${url}`;
  const fullImage = image.startsWith('http') ? image : `${baseUrl}${image}`;

  return {
    title: fullTitle,
    description,
    keywords: [
      'dentista',
      'clínica dental',
      'odontología',
      'sonrisa',
      'dientes',
      'salud bucal',
      'ortodoncia',
      'implantes dentales',
      'estética dental',
      ...keywords
    ].join(', '),
    authors: [{ name: 'Urban Sonríe' }],
    creator: 'Urban Sonríe',
    publisher: 'Urban Sonríe',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: fullUrl,
      siteName: 'Urban Sonríe',
      images: [
        {
          url: fullImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'es_ES',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [fullImage],
      creator: '@urbansonrie',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: 'your-google-verification-code',
    },
  };
}

// Predefined metadata for common pages
export const homeMetadata = generateMetadata({
  title: 'Urban Sonríe - Clínica Dental de Vanguardia',
  description: 'Descubre la excelencia en cuidado dental con tecnología de última generación. Especialistas en ortodoncia invisible, implantes dentales y estética dental.',
  keywords: ['clínica dental vanguardia', 'ortodoncia invisible', 'implantes dentales', 'estética dental'],
  url: '/'
});

export const aboutMetadata = generateMetadata({
  title: 'Sobre Nosotros - Nuestro Equipo y Filosofía',
  description: 'Conoce nuestro equipo de especialistas y nuestra filosofía de cuidado dental personalizado con tecnología de vanguardia.',
  keywords: ['equipo dental', 'especialistas', 'filosofía dental', 'tecnología dental'],
  url: '/sobre-nosotros'
});

export const servicesMetadata = generateMetadata({
  title: 'Servicios Dentales - Tratamientos Especializados',
  description: 'Ofrecemos una amplia gama de servicios dentales: ortodoncia, implantes, estética dental, cirugía maxilofacial y más.',
  keywords: ['servicios dentales', 'tratamientos dentales', 'especialidades dentales'],
  url: '/servicios'
});

export const membershipMetadata = generateMetadata({
  title: 'Membresías Dentales - Planes y Precios',
  description: 'Descubre nuestros planes de membresía dental con beneficios exclusivos y precios especiales para toda la familia.',
  keywords: ['membresía dental', 'planes dentales', 'precios dentales', 'beneficios dentales'],
  url: '/membresias'
});

export const invisalignMetadata = generateMetadata({
  title: 'Ortodoncia Invisible - Invisalign',
  description: 'Transforma tu sonrisa con ortodoncia invisible Invisalign. Tratamiento discreto y efectivo para alinear tus dientes.',
  keywords: ['ortodoncia invisible', 'invisalign', 'alineadores transparentes', 'sonrisa perfecta'],
  url: '/servicios/ortodoncia-invisible'
});

export const implantsMetadata = generateMetadata({
  title: 'Implantes Dentales - Solución Permanente',
  description: 'Recupera tu sonrisa con implantes dentales de última generación. Solución permanente y natural para dientes perdidos.',
  keywords: ['implantes dentales', 'prótesis dental', 'dientes perdidos', 'rehabilitación oral'],
  url: '/servicios/implantes'
});

export const contactMetadata = generateMetadata({
  title: 'Contacto - Agenda tu Cita',
  description: 'Contáctanos para agendar tu cita o resolver cualquier duda. Estamos aquí para ayudarte con tu salud dental.',
  keywords: ['contacto', 'agendar cita', 'consulta dental', 'información'],
  url: '/contacto'
});

export const blogMetadata = generateMetadata({
  title: 'Blog - Consejos y Noticias Dentales',
  description: 'Mantente informado con nuestros artículos sobre salud dental, consejos de cuidado bucal y las últimas tendencias en odontología.',
  keywords: ['blog dental', 'consejos salud bucal', 'noticias odontología', 'cuidado dental'],
  url: '/blog'
});