import { createFileRoute } from '@tanstack/react-router';
import { Recommendations } from '@/components/farm-tools';
import { pageHead } from '@/lib/agriculture';
export const Route = createFileRoute('/recommendations')({head:()=>pageHead('Crop Recommendations','Explore soil-based crop selection and fertilizer guidance.'),component:Recommendations});
