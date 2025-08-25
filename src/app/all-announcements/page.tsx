
'use client';
import { useState } from 'react';
import { AnnouncementList } from '@/components/campus-connect/announcement-list';
import { useAnnouncements } from '@/hooks/use-announcements';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { PostNoticeForm } from '@/components/campus-connect/post-notice-form';
import { PlusCircle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function AllAnnouncementsPage() {
  const { announcements } = useAnnouncements();
  const [isDialogOpen, setDialogOpen] = useState(false);
  
  return (
    <>
        <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-headline font-bold tracking-tight">Announcements</h2>
              <p className="text-muted-foreground">Stay updated with the latest news and events on campus.</p>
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
        <AnnouncementList initialAnnouncements={announcements} />
    </>
  );
}
