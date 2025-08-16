import { Metadata } from 'next';
import { aboutMetadata } from '../../lib/metadata';
import SobreNosotrosClient from './SobreNosotrosClient';

export const metadata: Metadata = aboutMetadata;

export default function SobreNosotros() {
  return <SobreNosotrosClient />;
}