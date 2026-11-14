import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/components/dashboard';
import { pageHead } from '@/lib/agriculture';
export const Route=createFileRoute('/')({head:()=>pageHead('Farm Overview','Monitor your AgriPulse farm, soil health, irrigation, crop performance and daily tasks.'),component:Dashboard});
