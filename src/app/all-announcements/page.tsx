
'use client';
import { AnnouncementList } from '@/components/campus-connect/announcement-list';
import { useAnnouncements } from '@/hooks/use-announcements';

export default function AllAnnouncementsPage() {
  const { announcements } = useAnnouncements();
  
  return (
    <>
        <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-headline font-bold tracking-tight">Announcements</h2>
              <p className="text-muted-foreground">Stay updated with the latest news and events on campus.</p>
            </div>
        </div>
        <AnnouncementList initialAnnouncements={announcements} />
    </>
  );
}
