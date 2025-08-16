import { Metadata } from 'next';
import EndodonciaClient from './EndodonciaClient';

export const metadata: Metadata = {
  title: 'Endodoncia | Urban Sonríe',
  description: 'Tratamiento de endodoncia en Urban Sonríe. Salvamos dientes dañados con técnicas avanzadas y sin dolor.',
  keywords: 'endodoncia, tratamiento de conducto, dolor dental, salvar diente, root canal',
};

export default function EndodonciaPage() {
  return <EndodonciaClient />;
}