import { Metadata } from 'next';
import OrtodonciaClient from './OrtodonciaClient';

export const metadata: Metadata = {
  title: 'Ortodoncia | Urban Sonríe',
  description: 'Servicios de ortodoncia en Urban Sonríe. Brackets tradicionales, ortodoncia invisible y tratamientos personalizados.',
  keywords: 'ortodoncia, brackets, ortodoncia invisible, alineadores, corrección dental',
};

export default function OrtodonciaPage() {
  return <OrtodonciaClient />;
}