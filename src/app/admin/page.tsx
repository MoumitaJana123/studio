
'use client';
import { useState } from 'react';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/campus-connect/sidebar-nav';
import { Header } from '@/components/campus-connect/header';
import { AnnouncementTable } from '@/components/campus-connect/announcement-table';
import { useAnnouncements } from '@/hooks/use-announcements';
import { Shield, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { PostNoticeForm } from '@/components/campus-connect/post-notice-form';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function AdminPage() {
  const { announcements, deleteAnnouncement } = useAnnouncements();
  const [isDialogOpen, setDialogOpen] = useState(false);
  
  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">
            <div className="space-y-8">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Shield className="h-8 w-8 text-primary"/>
                        <div>
                            <h2 className="text-3xl font-headline font-bold tracking-tight">Welcome, Admin!</h2>
                            <p className="text-muted-foreground">Manage and post announcements from this central panel.</p>
                        </div>
                    </div>
                    <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
                      <DialogTrigger asChild>
                        <Button>
                          <PlusCircle className="mr-2 h-4 w-4" />
                          Post a New Notice
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-3xl">
                          <DialogHeader>
                              <DialogTitle className="text-2xl font-headline">Post a New Notice</DialogTitle>
                              <DialogDescription>
                                  Create and publish a new announcement to the student body.
                              </DialogDescription>
                          </DialogHeader>
                          <ScrollArea className="max-h-[70vh] pr-6">
                            <PostNoticeForm onPost={() => setDialogOpen(false)} />
                          </ScrollArea>
                      </DialogContent>
                    </Dialog>
                </div>

                <div className="grid gap-8">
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
