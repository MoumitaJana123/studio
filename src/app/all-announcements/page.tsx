
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { AnnouncementList } from '@/components/campus-connect/announcement-list';
import { announcements } from '@/lib/data';

export default function AllAnnouncementsPage() {
  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">
          <AnnouncementList initialAnnouncements={announcements} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
