
'use client'
import { useState } from 'react';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bookmark } from 'lucide-react';
import { useSavedAnnouncements } from '@/hooks/use-saved-announcements';
import { AnnouncementCard } from '@/components/campus-connect/announcement-card';
import { useAnnouncements } from '@/hooks/use-announcements';


export default function SavedAnnouncementsPage() {
  const { savedIds } = useSavedAnnouncements();
  const { announcements } = useAnnouncements();
  
  const savedAnnouncements = announcements.filter(ann => savedIds.includes(ann.id));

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
                    <Bookmark className="h-8 w-8 text-primary"/>
                    <div>
                        <h2 className="text-3xl font-headline font-bold tracking-tight">Saved Announcements</h2>
                        <p className="text-muted-foreground">Your bookmarked announcements for easy access.</p>
                    </div>
                </div>

                {savedAnnouncements.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {savedAnnouncements.map((ann) => (
                        <AnnouncementCard key={ann.id} announcement={ann} />
                        ))}
                    </div>
                ) : (
                <div className="text-center py-16 border-2 border-dashed rounded-lg">
                    <h3 className="text-xl font-semibold">No Saved Announcements</h3>
                    <p className="text-muted-foreground mt-2">Click the bookmark icon on an announcement to save it here.</p>
                </div>
                )}
            </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
