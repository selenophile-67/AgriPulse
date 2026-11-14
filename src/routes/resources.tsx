import { createFileRoute } from '@tanstack/react-router';
import { Resources } from '@/components/farm-tools';
import { pageHead } from '@/lib/agriculture';
export const Route = createFileRoute('/resources')({head:()=>pageHead('Resources and Schemes','Official Indian and Odisha agricultural resources.'),component:Resources});
