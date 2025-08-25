

import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { AnnouncementList } from '@/components/campus-connect/announcement-list';
import { announcements } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function CampusConnect() {
  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">
          <Card className="mb-8">
            <CardHeader>
                <CardTitle>Welcome to CampusConnect</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground mb-4">Your central hub for all campus announcements. Navigate to different sections using the sidebar.</p>
                <div className="flex gap-4">
                    <Button asChild>
                        <Link href="/all-announcements">View All Announcements</Link>
                    </Button>
                    <Button variant="outline" asChild>
                        <Link href="/post-notice">Post a Notice</Link>
                    </Button>
                </div>
            </CardContent>
          </Card>
           <AnnouncementList initialAnnouncements={announcements} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
