// src/components/layout/Sidebar.tsx
import React from 'react';
import Link from 'next/link';
import { Home, Settings, Users } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="w-64 bg-gray-800 text-white p-4">
      <div className="text-2xl font-bold mb-8">Opus</div>
      <nav>
        <ul>
          <li className="mb-4">
            <Link href="/" className="flex items-center p-2 rounded hover:bg-gray-700">
              <Home className="mr-3" />
              Dashboard
            </Link>
          </li>
          <li className="mb-4">
            <Link href="/users" className="flex items-center p-2 rounded hover:bg-gray-700">
              <Users className="mr-3" />
              Users
            </Link>
          </li>
          <li className="mb-4">
            <Link href="/settings" className="flex items-center p-2 rounded hover:bg-gray-700">
              <Settings className="mr-3" />
              Settings
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
