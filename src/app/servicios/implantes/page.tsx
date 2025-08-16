import { Metadata } from 'next';
import { implantsMetadata } from '../../../lib/metadata';
import ImplantesClient from './ImplantesClient';

export const metadata: Metadata = implantsMetadata;

export default function ImplantesPage() {
  return <ImplantesClient />;
}