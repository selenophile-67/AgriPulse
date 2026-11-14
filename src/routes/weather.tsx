import { createFileRoute } from '@tanstack/react-router';
import { Weather } from '@/components/farm-tools';
import { pageHead } from '@/lib/agriculture';
export const Route = createFileRoute('/weather')({head:()=>pageHead('Weather Intelligence','Current Odisha weather and seven-day agricultural forecasts.'),component:Weather});
