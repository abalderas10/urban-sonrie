'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'sm' | 'md' | 'lg';
  shadow?: 'sm' | 'md' | 'lg' | 'xl';
  rounded?: 'sm' | 'md' | 'lg' | 'xl';
  onClick?: () => void;
}

export default function Card({
  children,
  className = '',
  hover = true,
  padding = 'md',
  shadow = 'md',
  rounded = 'lg',
  onClick
}: CardProps) {
  // Base daisyUI card class
  const baseClasses = 'card bg-base-100';
  
  const paddingClasses = {
    sm: 'card-compact',
    md: 'card-normal',
    lg: 'card-side'
  };
  
  const shadowClasses = {
    sm: 'shadow',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl'
  };
  
  const roundedClasses = {
    sm: 'rounded',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl'
  };
  
  const hoverClasses = hover ? 'hover:shadow-xl transition-all duration-300' : '';
  const clickableClasses = onClick ? 'cursor-pointer' : '';
  
  const classes = `${baseClasses} ${paddingClasses[padding]} ${shadowClasses[shadow]} ${roundedClasses[rounded]} ${hoverClasses} ${clickableClasses} ${className}`;
  
  return (
    <motion.div
      className={classes}
      onClick={onClick}
      whileHover={hover ? { scale: 1.02, y: -4 } : {}}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

// Componentes específicos de tarjeta
export function ServiceCard({
  title,
  description,
  icon,
  image,
  onClick,
  className = ''
}: {
  title: string;
  description: string;
  icon?: ReactNode;
  image?: string;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Card onClick={onClick} className={className}>
      {image && (
        <div className="mb-4 h-48 bg-gray-200 rounded-lg overflow-hidden">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      {icon && (
        <div className="mb-4 text-4xl text-blue-600">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </Card>
  );
}

export function TestimonialCard({
  name,
  role,
  content,
  avatar,
  rating = 5,
  className = ''
}: {
  name: string;
  role: string;
  content: string;
  avatar?: string;
  rating?: number;
  className?: string;
}) {
  return (
    <Card className={className}>
      <div className="flex items-center mb-4">
        {avatar ? (
          <img src={avatar} alt={name} className="w-12 h-12 rounded-full mr-4" />
        ) : (
          <div className="w-12 h-12 bg-gray-300 rounded-full mr-4 flex items-center justify-center">
            <span className="text-gray-600 font-semibold">{name.charAt(0)}</span>
          </div>
        )}
        <div>
          <h4 className="font-semibold text-gray-900">{name}</h4>
          <p className="text-sm text-gray-600">{role}</p>
        </div>
      </div>
      
      <div className="flex mb-3">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={`text-lg ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}>
            ★
          </span>
        ))}
      </div>
      
      <p className="text-gray-700 leading-relaxed italic">&ldquo;{content}&rdquo;</p>
    </Card>
  );
}

export function PricingCard({
  title,
  subtitle,
  price,
  period,
  features,
  popular = false,
  ctaText,
  onCtaClick,
  className = ''
}: {
  title: string;
  subtitle?: string;
  price: string;
  period?: string;
  features: string[];
  popular?: boolean;
  ctaText: string;
  onCtaClick?: () => void;
  className?: string;
}) {
  return (
    <Card 
      className={`relative ${popular ? 'ring-2 ring-blue-500 scale-105' : ''} ${className}`}
      hover={true}
    >
      {popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
            Más Popular
          </span>
        </div>
      )}
      
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
        {subtitle && <p className="text-gray-600 mb-4">{subtitle}</p>}
        
        <div className="mb-6">
          <span className="text-4xl font-bold text-blue-600">{price}</span>
          {period && <span className="text-gray-600 ml-2">{period}</span>}
        </div>
        
        <ul className="space-y-3 mb-8 text-left">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <span className="text-green-500 mr-2 mt-1">✓</span>
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
        
        <motion.button
          className={`w-full py-3 px-6 rounded-full font-semibold transition-all duration-300 ${
            popular
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          }`}
          onClick={onCtaClick}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {ctaText}
        </motion.button>
      </div>
    </Card>
  );
}