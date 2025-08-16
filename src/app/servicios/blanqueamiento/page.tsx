import { Metadata } from 'next';
import BlanqueamientoClient from './BlanqueamientoClient';

export const metadata: Metadata = {
  title: 'Blanqueamiento Dental | Urban Sonríe',
  description: 'Servicio de blanqueamiento dental profesional en Urban Sonríe. Recupera la blancura natural de tus dientes con tratamientos seguros y efectivos.',
  keywords: 'blanqueamiento dental, dientes blancos, estética dental, sonrisa blanca',
};

export default function BlanqueamientoPage() {
  return <BlanqueamientoClient />;
}