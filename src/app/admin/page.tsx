
'use client';
import { useState } from 'react';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { PostNoticeForm } from '@/components/campus-connect/post-notice-form';
import { AnnouncementTable } from '@/components/campus-connect/announcement-table';
import { useAnnouncements } from '@/hooks/use-announcements';
import { Shield } from 'lucide-react';

export default function AdminPage() {
  const { announcements, deleteAnnouncement } = useAnnouncements();
  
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
                    <Shield className="h-8 w-8 text-primary"/>
                    <div>
                        <h2 className="text-3xl font-headline font-bold tracking-tight">Admin Panel</h2>
                        <p className="text-muted-foreground">Manage announcements and post new notices.</p>
                    </div>
                </div>

                <div className="grid gap-12 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                        <h3 className="text-2xl font-headline font-bold mb-4">Post a New Notice</h3>
                        <PostNoticeForm />
                    </div>
                    <div className="lg:col-span-3">
                         <AnnouncementTable announcements={announcements} onDelete={deleteAnnouncement} />
                    </div>
                </div>
            </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
