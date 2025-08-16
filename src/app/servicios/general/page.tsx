import { Metadata } from 'next';
import GeneralClient from './GeneralClient';

export const metadata: Metadata = {
  title: 'Odontología General | Urban Sonríe',
  description: 'Servicios de odontología general en Urban Sonríe. Limpiezas, empastes, extracciones y cuidado dental preventivo.',
  keywords: 'odontología general, limpieza dental, empastes, extracciones, cuidado preventivo',
};

export default function GeneralPage() {
  return <GeneralClient />;
}