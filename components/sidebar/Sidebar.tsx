'use client';

import React from 'react';
import Link from 'next/link';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Home, MessageCircle, Phone, List, Settings } from 'lucide-react';

const items = [
  { title: 'Home', url: '/dashbord', icon: Home },
  { title: 'Course List', url: '/dashbord/course', icon: MessageCircle },
  { title: 'Term', url: '/dashbord/term', icon: Phone },
  { title: 'Module', url: '/dashbord/module', icon: List },
  { title: 'Section', url: '/dashbord/section', icon: Settings },
];

export default function SidebarMenuComponent() {
  return (
    <Sidebar>
      <div className="p-4 border-b font-bold text-lg">Course List</div>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url} className="flex items-center gap-2 px-2 py-1 hover:bg-gray-100 rounded">
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
