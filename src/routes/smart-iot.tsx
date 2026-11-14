import { createFileRoute } from '@tanstack/react-router';
import { SmartIoT } from '@/components/farm-tools';
import { pageHead } from '@/lib/agriculture';
export const Route = createFileRoute('/smart-iot')({head:()=>pageHead('Smart IoT','Simulated irrigation, soil nutrient monitoring and greenhouse controls.'),component:SmartIoT});
