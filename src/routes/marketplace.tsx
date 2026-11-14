import { createFileRoute } from '@tanstack/react-router';
import { Marketplace } from '@/components/farm-tools';
import { pageHead } from '@/lib/agriculture';
export const Route = createFileRoute('/marketplace')({head:()=>pageHead('Agricultural Marketplace','Browse and filter demonstration agricultural product listings.'),component:Marketplace});
