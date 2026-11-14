import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/components/dashboard';
import { pageHead } from '@/lib/agriculture';
export const Route=createFileRoute('/dashboard')({head:()=>pageHead('Farm Dashboard','Your connected agricultural dashboard with farm insights and daily tasks.'),component:Dashboard});
