'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import Button from '../ui/Button';

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  backgroundImage?: string;
  backgroundVideo?: string;
  overlay?: boolean;
  overlayOpacity?: number;
  textAlign?: 'left' | 'center' | 'right';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children?: ReactNode;
  className?: string;
}

export default function HeroSection({
  title,
  subtitle,
  description,
  ctaText,
  ctaHref,
  onCtaClick,
  backgroundImage,
  backgroundVideo,
  overlay = true,
  overlayOpacity = 0.5,
  textAlign = 'center',
  size = 'lg',
  children,
  className = ''
}: HeroSectionProps) {
  const sizeClasses = {
    sm: 'py-12 md:py-16',
    md: 'py-16 md:py-20',
    lg: 'py-20 md:py-24',
    xl: 'py-24 md:py-32'
  };
  
  const textAlignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };
  
  const titleSizes = {
    sm: 'text-3xl md:text-4xl',
    md: 'text-4xl md:text-5xl',
    lg: 'text-4xl md:text-6xl',
    xl: 'text-5xl md:text-7xl'
  };
  
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };
  
  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <section className={`relative overflow-hidden ${sizeClasses[size]} ${className}`}>
      {/* Background Image */}
      {backgroundImage && (
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      
      {/* Background Video */}
      {backgroundVideo && (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>
      )}
      
      {/* Overlay */}
      {overlay && (backgroundImage || backgroundVideo) && (
        <div 
          className="absolute inset-0 bg-black"
          style={{ opacity: overlayOpacity }}
        />
      )}
      
      {/* Gradient Background (when no image/video) */}
      {!backgroundImage && !backgroundVideo && (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100" />
      )}
      
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full opacity-20" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-200 rounded-full opacity-20" />
      </div>
      
      {/* Content */}
      <div className="container relative z-10">
        <motion.div
          className={`max-w-4xl ${textAlign === 'center' ? 'mx-auto' : ''} ${textAlignClasses[textAlign]}`}
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {subtitle && (
            <motion.p
              className={`text-lg md:text-xl font-medium mb-4 ${
                backgroundImage || backgroundVideo ? 'text-white' : 'text-blue-600'
              }`}
              variants={fadeInUp}
            >
              {subtitle}
            </motion.p>
          )}
          
          <motion.h1
            className={`${titleSizes[size]} font-bold mb-6 leading-tight ${
              backgroundImage || backgroundVideo ? 'text-white' : 'text-gray-900'
            }`}
            variants={fadeInUp}
          >
            {title}
          </motion.h1>
          
          {description && (
            <motion.p
              className={`text-lg md:text-xl mb-8 leading-relaxed max-w-3xl ${
                textAlign === 'center' ? 'mx-auto' : ''
              } ${
                backgroundImage || backgroundVideo ? 'text-gray-200' : 'text-gray-600'
              }`}
              variants={fadeInUp}
            >
              {description}
            </motion.p>
          )}
          
          {(ctaText || children) && (
            <motion.div
              className={`flex flex-wrap gap-4 ${
                textAlign === 'center' ? 'justify-center' : 
                textAlign === 'right' ? 'justify-end' : 'justify-start'
              }`}
              variants={fadeInUp}
            >
              {ctaText && (
                <Button
                  variant="primary"
                  size={size === 'xl' ? 'lg' : 'md'}
                  onClick={onCtaClick}
                  className="shadow-xl hover:shadow-2xl"
                >
                  {ctaText}
                </Button>
              )}
              {children}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

// Specialized Hero Components
export function HomeHero() {
  return (
    <HeroSection
      subtitle="Clínica Dental de Vanguardia"
      title="Tu Sonrisa Perfecta Nos Inspira"
      description="Descubre la excelencia en cuidado dental con tecnología de última generación y un equipo de especialistas comprometidos con tu bienestar y confianza."
      ctaText="Agenda tu Cita"
      size="xl"
      backgroundImage="/images/hero-bg.jpg"
    />
  );
}

export function ServiceHero({ title, description }: { title: string; description: string }) {
  return (
    <HeroSection
      title={title}
      description={description}
      ctaText="Solicitar Información"
      size="lg"
      className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
      overlay={false}
    />
  );
}

export function ContactHero() {
  return (
    <HeroSection
      title="Contáctanos"
      description="Estamos aquí para responder todas tus preguntas y ayudarte a comenzar tu camino hacia una sonrisa perfecta."
      size="md"
      textAlign="center"
    />
  );
}