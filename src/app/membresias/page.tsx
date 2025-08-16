import { Metadata } from 'next';
import { membershipMetadata } from '../../lib/metadata';
import MembresiaClient from '../../components/MembresiaClient';

export const metadata: Metadata = membershipMetadata;

export default function MembresiaPage() {
  return <MembresiaClient />;
}