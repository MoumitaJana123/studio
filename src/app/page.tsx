

'use client';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import AllAnnouncementsPage from './all-announcements/page';

export default function CampusConnect() {
  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">
            <AllAnnouncementsPage />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
