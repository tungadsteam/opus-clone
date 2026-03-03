// src/components/ui/Card.tsx
import React from 'react';

interface CardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  description: string;
}

const Card: React.FC<CardProps> = ({ title, value, icon, description }) => {
  return (
    <div className="bg-gray-800 p-6 rounded-lg">
      <div className="flex justify-between items-start">
        <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
        {icon}
      </div>
      <p className="text-3xl font-bold mt-2">{value}</p>
      <p className="text-sm text-gray-500 mt-2">{description}</p>
    </div>
  );
};

export default Card;
