import { createFileRoute } from '@tanstack/react-router';
import { AgriBot } from '@/components/farm-tools';
import { pageHead } from '@/lib/agriculture';
export const Route = createFileRoute('/agribot')({head:()=>pageHead('AgriBot Assistant','Practical multilingual farming guidance demonstration.'),component:AgriBot});
