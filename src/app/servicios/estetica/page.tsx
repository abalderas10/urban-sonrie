import { Metadata } from 'next';
import EsteticaClient from './EsteticaClient';

export const metadata: Metadata = {
  title: 'Estética Dental | Urban Sonríe',
  description: 'Servicios de estética dental en Urban Sonríe. Transforma tu sonrisa con blanqueamientos, carillas y diseño de sonrisa 3D.',
  keywords: 'estética dental, blanqueamiento, carillas, diseño de sonrisa, sonrisa perfecta',
};

export default function EsteticaPage() {
  return <EsteticaClient />;
}