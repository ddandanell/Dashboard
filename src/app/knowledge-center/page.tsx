import type { Metadata } from 'next';
import { KnowledgeCenterClient } from './KnowledgeCenterClient';

export const metadata: Metadata = {
  title: 'Knowledge Center — Data Control Center',
  description: 'External intelligence log with source, date, confidence, missing info, and next action for each entry.',
};

export default function KnowledgeCenterPage() {
  return <KnowledgeCenterClient />;
}
