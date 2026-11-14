import { createFileRoute } from '@tanstack/react-router';
import { AIAgriculture } from '@/components/farm-tools';
import { pageHead } from '@/lib/agriculture';
export const Route = createFileRoute('/ai-agriculture')({head:()=>pageHead('AI Agriculture','Crop inspection demonstrations and illustrative yield scenarios.'),component:AIAgriculture});
