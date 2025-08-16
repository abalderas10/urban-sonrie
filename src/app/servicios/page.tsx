import { Metadata } from 'next';
import { servicesMetadata } from '@/lib/metadata';
import ServiciosClient from './ServiciosClient';

export const metadata: Metadata = servicesMetadata;

export default function ServiciosPage() {
  return <ServiciosClient />;
}