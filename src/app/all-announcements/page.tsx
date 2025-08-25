
'use client';
import { useState } from 'react';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { AnnouncementList } from '@/components/campus-connect/announcement-list';
import { useAnnouncements } from '@/hooks/use-announcements';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { PostNoticeForm } from '@/components/campus-connect/post-notice-form';

export default function AllAnnouncementsPage() {
  const { announcements } = useAnnouncements();
  const [isPostNoticeOpen, setPostNoticeOpen] = useState(false);
  
  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">
          <div className="flex items-center justify-between gap-4 mb-8">
             <div>
                <h2 className="text-3xl font-headline font-bold tracking-tight">Announcements</h2>
                <p className="text-muted-foreground">Stay updated with the latest news and events on campus.</p>
            </div>
            <Dialog open={isPostNoticeOpen} onOpenChange={setPostNoticeOpen}>
                <DialogTrigger asChild>
                    <Button>
                        <PlusCircle className="mr-2"/>
                        Post Notice
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-h-[90svh] flex flex-col">
                    <DialogHeader>
                        <DialogTitle>Post a New Notice</DialogTitle>
                    </DialogHeader>
                    <div className="overflow-hidden flex-grow">
                        <PostNoticeForm 
                            defaultStudentTarget="all"
                            onPost={() => setPostNoticeOpen(false)} 
                            inCard={false}
                        />
                    </div>
                </DialogContent>
            </Dialog>
          </div>
          <AnnouncementList initialAnnouncements={announcements} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
