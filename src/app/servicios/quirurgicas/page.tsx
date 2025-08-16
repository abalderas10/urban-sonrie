import { Metadata } from 'next';
import QuirurgicasClient from './QuirurgicasClient';

export const metadata: Metadata = {
  title: 'Cirugías Dentales | Urban Sonríe',
  description: 'Servicios de cirugía dental en Urban Sonríe. Extracciones complejas, cirugía oral y procedimientos especializados.',
  keywords: 'cirugía dental, extracciones complejas, cirugía oral, procedimientos quirúrgicos',
};

export default function QuirurgicasPage() {
  return <QuirurgicasClient />;
}