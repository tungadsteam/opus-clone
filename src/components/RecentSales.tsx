// src/components/RecentSales.tsx
import React from 'react';

const salesData = [
  { name: 'Olivia Martin', email: 'olivia.martin@email.com', amount: '+$1,999.00' },
  { name: 'Jackson Lee', email: 'jackson.lee@email.com', amount: '+$39.00' },
  { name: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', amount: '+$299.00' },
  { name: 'William Kim', email: 'will@email.com', amount: '+$99.00' },
  { name: 'Sofia Davis', email: 'sofia.davis@email.com', amount: '+$39.00' },
];

const RecentSales = () => {
  return (
    <div className="bg-gray-800 p-6 rounded-lg">
      <h3 className="font-medium">Recent Sales</h3>
      <p className="text-sm text-gray-500">You made 265 sales this month.</p>
      <div className="mt-6 space-y-8">
        {salesData.map((sale, index) => (
          <div key={index} className="flex items-center">
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">{sale.name}</p>
              <p className="text-sm text-gray-500">{sale.email}</p>
            </div>
            <div className="ml-auto font-medium">{sale.amount}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentSales;
