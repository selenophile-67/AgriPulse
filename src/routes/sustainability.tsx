import { createFileRoute } from '@tanstack/react-router';
import { Sustainability } from '@/components/farm-tools';
import { pageHead } from '@/lib/agriculture';
export const Route = createFileRoute('/sustainability')({head:()=>pageHead('Sustainability Center','Explore biogas, hydroponics, aquaponics and hydrogel experiments.'),component:Sustainability});
