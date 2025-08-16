import { Metadata } from 'next';
import { invisalignMetadata } from '../../../lib/metadata';
import OrtodonciaInvisibleClient from './OrtodonciaInvisibleClient';

export const metadata: Metadata = invisalignMetadata;

export default function OrtodonciaInvisiblePage() {
  return <OrtodonciaInvisibleClient />;
}