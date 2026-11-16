import { createFileRoute } from '@tanstack/react-router';
import { Translator } from '@/components/translator';
import { pageHead } from '@/lib/agriculture';

export const Route = createFileRoute('/translator')({
  head: () => pageHead('Indian Language Translator', 'Translate farm text between English and all 22 scheduled Indian languages with AgriPulse AI translation.'),
  component: Translator,
});