// app/dashboard/layout.tsx
"use client";

import React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import SidebarMenuComponent from "@/components/sidebar/Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-gray-50">
        {/* Sidebar left */}
        <aside className="w-64 border-r bg-white">
          <SidebarMenuComponent />
        </aside>

        {/* Page content right */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
