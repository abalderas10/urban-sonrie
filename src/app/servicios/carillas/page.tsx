import { Metadata } from 'next';
import CarillasClient from './CarillasClient';

export const metadata: Metadata = {
  title: 'Carillas Dentales | Urban Sonríe',
  description: 'Carillas dentales de porcelana y composite en Urban Sonríe. Transforma tu sonrisa con resultados naturales y duraderos.',
  keywords: 'carillas dentales, carillas de porcelana, estética dental, sonrisa perfecta, diseño de sonrisa',
};

export default function CarillasPage() {
  return <CarillasClient />;
}