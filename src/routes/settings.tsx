import { createFileRoute } from '@tanstack/react-router';
import { Settings } from '@/components/farm-tools';
import { pageHead } from '@/lib/agriculture';
export const Route = createFileRoute('/settings')({head:()=>pageHead('Profile and Settings','Sign in to save your AgriPulse farm records and tasks.'),component:Settings});
