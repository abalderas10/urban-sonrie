import { Metadata } from 'next';
import RehabilitacionClient from './RehabilitacionClient';

export const metadata: Metadata = {
  title: 'Rehabilitación Oral | Urban Sonríe',
  description: 'Servicios de rehabilitación oral en Urban Sonríe. Prótesis dentales, implantes y restauraciones completas.',
  keywords: 'rehabilitación oral, prótesis dentales, implantes, coronas, puentes dentales',
};

export default function RehabilitacionPage() {
  return <RehabilitacionClient />;
}