import { Metadata } from 'next';
import OdontopediatriaClient from './OdontopediatriaClient';

export const metadata: Metadata = {
  title: 'Odontopediatría | Urban Sonríe',
  description: 'Servicios de odontopediatría en Urban Sonríe. Cuidado dental especializado para niños y adolescentes.',
  keywords: 'odontopediatría, dentista niños, cuidado dental infantil, prevención dental niños',
};

export default function OdontopediatriaPage() {
  return <OdontopediatriaClient />;
}