
'use client';

import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { Building2 } from 'lucide-react';
import { AnnouncementTable } from '@/components/campus-connect/announcement-table';
import { announcements as initialAnnouncements } from '@/lib/data';
import { useState } from 'react';
import type { Announcement } from '@/lib/types';

export default function AdminPanel() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);

  const handleDelete = (id: string) => {
    setAnnouncements(announcements.filter((ann) => ann.id !== id));
  };

  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">
            <div className="space-y-8">
                <div className="flex items-center gap-4">
                    <Building2 className="h-8 w-8 text-primary"/>
                    <div>
                        <h2 className="text-3xl font-headline font-bold tracking-tight">Admin Panel</h2>
                        <p className="text-muted-foreground">Manage announcements, users, and categories.</p>
                    </div>
                </div>
                <AnnouncementTable announcements={announcements} onDelete={handleDelete} />
            </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
