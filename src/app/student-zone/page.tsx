
'use client'
import { useState } from 'react';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Bookmark } from 'lucide-react';
import { useSavedAnnouncements } from '@/hooks/use-saved-announcements';
import { AnnouncementList } from '@/components/campus-connect/announcement-list';
import { announcements } from '@/lib/data';

export default function StudentZone() {
  const { savedIds } = useSavedAnnouncements();
  const [allAnnouncements] = useState(announcements);

  const savedAnnouncements = allAnnouncements.filter(ann => savedIds.includes(ann.id));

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
                    <User className="h-8 w-8 text-primary"/>
                    <div>
                        <h2 className="text-3xl font-headline font-bold tracking-tight">Student Zone</h2>
                        <p className="text-muted-foreground">Your personalized space for announcements and resources.</p>
                    </div>
                </div>

                <Card>
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                      <Bookmark className="h-6 w-6 text-primary"/>
                      <CardTitle>Your Saved Announcements</CardTitle>
                  </CardHeader>
                  <CardContent>
                      {savedAnnouncements.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                          {savedAnnouncements.map((ann) => (
                            <div key={ann.id} className="[&>div]:h-full">
                              <AnnouncementList initialAnnouncements={[ann]} isMinimal={true} />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted-foreground">You haven't saved any announcements yet. Click the bookmark icon on an announcement to save it.</p>
                      )}
                  </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Quick Links</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>This section is under construction. Soon you will find quick links to resources!</p>
                    </CardContent>
                </Card>
            </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
