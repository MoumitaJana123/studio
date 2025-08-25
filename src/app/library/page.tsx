
'use client'
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { Bookmark, Download } from 'lucide-react';
import { useSavedAnnouncements } from '@/hooks/use-saved-announcements';
import { useDownloadedAnnouncements } from '@/hooks/use-downloaded-announcements';
import { AnnouncementCard } from '@/components/campus-connect/announcement-card';
import { useAnnouncements } from '@/hooks/use-announcements';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const AnnouncementGrid = ({ announcements }: { announcements: ReturnType<typeof useAnnouncements>['announcements'] }) => {
    if (announcements.length === 0) {
        return (
            <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <h3 className="text-xl font-semibold">No Announcements Found</h3>
                <p className="text-muted-foreground mt-2">This section is currently empty. You can save or download announcements from the main feed.</p>
            </div>
        );
    }

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {announcements.map((ann) => (
                <AnnouncementCard key={ann.id} announcement={ann} />
            ))}
        </div>
    );
}

export default function LibraryPage() {
  const { announcements } = useAnnouncements();
  const { savedIds } = useSavedAnnouncements();
  const { downloadedIds } = useDownloadedAnnouncements();
  
  const savedAnnouncements = announcements.filter(ann => savedIds.includes(ann.id));
  const downloadedAnnouncements = announcements.filter(ann => downloadedIds.includes(ann.id));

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
                        <h2 className="text-3xl font-headline font-bold tracking-tight">My Library</h2>
                        <p className="text-muted-foreground">Your saved and downloaded announcements.</p>
                    </div>
                </div>

                <Tabs defaultValue="saved" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="saved">
                            <Bookmark className="mr-2 h-4 w-4" />
                            Saved ({savedAnnouncements.length})
                        </TabsTrigger>
                        <TabsTrigger value="downloaded">
                            <Download className="mr-2 h-4 w-4" />
                            Downloaded ({downloadedAnnouncements.length})
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="saved" className="pt-6">
                        <AnnouncementGrid announcements={savedAnnouncements} />
                    </TabsContent>
                    <TabsContent value="downloaded" className="pt-6">
                        <AnnouncementGrid announcements={downloadedAnnouncements} />
                    </TabsContent>
                </Tabs>
            </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
