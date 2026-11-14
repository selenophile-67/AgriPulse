import { createFileRoute } from '@tanstack/react-router';
import { Home } from '@/components/farm-tools';
import { pageHead } from '@/lib/agriculture';
export const Route = createFileRoute('/home')({head:()=>pageHead('Smart Farming, Smarter Future','AgriPulse brings connected insights and sustainable farming together.'),component:Home});
