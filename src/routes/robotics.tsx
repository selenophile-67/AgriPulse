import { createFileRoute } from '@tanstack/react-router';
import { Robotics } from '@/components/farm-tools';
import { pageHead } from '@/lib/agriculture';
export const Route = createFileRoute('/robotics')({head:()=>pageHead('Agricultural Robotics','Control seeder and weeder simulations and cold-storage inventory.'),component:Robotics});
