'use client';

import { Authenticated } from 'convex/react';
import Sidebar from './Sidebar';

export default function AuthenticatedLayout({ children }: { children: React.ReactNode }) {
  return (
    <Authenticated>
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 overflow-hidden">
          {children}
        </div>
      </div>
    </Authenticated>
  );
}
