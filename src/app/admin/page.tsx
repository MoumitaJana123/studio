
'use client';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { AnnouncementTable } from '@/components/campus-connect/announcement-table';
import { useAnnouncements } from '@/hooks/use-announcements';
import { Shield } from 'lucide-react';
import { PostNoticeForm } from '@/components/campus-connect/post-notice-form';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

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
                        <h2 className="text-3xl font-headline font-bold tracking-tight">Welcome, Admin!</h2>
                        <p className="text-muted-foreground">Post, manage, and delete announcements from this central panel.</p>
                    </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                    <div className="space-y-8">
                        <Card className="max-h-[calc(100vh-12rem)] flex flex-col">
                            <CardHeader>
                                <CardTitle>Post a New Notice</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow overflow-hidden">
                                <ScrollArea className="h-full pr-6">
                                    <PostNoticeForm />
                                </ScrollArea>
                            </CardContent>
                        </Card>
                    </div>
                    <div className="space-y-8">
                         <AnnouncementTable announcements={announcements} onDelete={deleteAnnouncement} />
                    </div>
                </div>

            </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
