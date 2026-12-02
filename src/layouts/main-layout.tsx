import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AppSidebar } from './app-sidebar';

export function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen w-full">
      <AppSidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen((open) => !open)}
      />
      <main className="flex-1 overflow-auto p-5">
        <Outlet />
      </main>
    </div>
  );
}
