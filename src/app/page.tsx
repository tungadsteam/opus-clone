// src/app/page.tsx
import Card from '@/components/ui/Card';
import { DollarSign, Users, ShoppingCart } from 'lucide-react';
import { OverviewChart } from '@/components/charts/OverviewChart';
import RecentSales from '@/components/RecentSales';

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card
          title="Total Revenue"
          value="$45,231.89"
          icon={<DollarSign className="text-green-500" />}
          description="+20.1% from last month"
        />
        <Card
          title="Subscriptions"
          value="+2350"
          icon={<Users className="text-blue-500" />}
          description="+180.1% from last month"
        />
        <Card
          title="Sales"
          value="+12,234"
          icon={<ShoppingCart className="text-purple-500" />}
          description="+19% from last month"
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Overview</h2>
          <OverviewChart />
        </div>
        <RecentSales />
      </div>
    </div>
  );
}
