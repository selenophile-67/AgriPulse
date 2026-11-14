import { createFileRoute } from '@tanstack/react-router';
import { FarmManagement } from '@/components/farm-tools';
import { pageHead } from '@/lib/agriculture';
export const Route = createFileRoute('/farm-management')({head:()=>pageHead('Farm Management','Manage your farms, plan tasks and compare cultivation profitability.'),component:FarmManagement});
