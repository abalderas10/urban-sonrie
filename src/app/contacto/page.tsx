import { Metadata } from 'next';
import { contactMetadata } from '../../lib/metadata';
import ContactoClient from './ContactoClient';

export const metadata: Metadata = contactMetadata;

export default function ContactoPage() {
  return <ContactoClient />;
}