
'use client';
import { useState } from 'react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Bell } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAnnouncements } from '@/hooks/use-announcements';
import { useReadAnnouncements } from '@/hooks/use-read-announcements';
import { AnnouncementDetail } from './announcement-detail';
import type { Announcement } from '@/lib/types';

export function Header() {
  const { announcements } = useAnnouncements();
  const { readIds, addReadId } = useReadAnnouncements();
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);

  const unreadAnnouncements = announcements
    .filter((ann) => !readIds.includes(ann.id))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const recentUnread = unreadAnnouncements.slice(0, 5);
  const unreadCount = unreadAnnouncements.length;

  const handleNotificationClick = (announcement: Announcement) => {
    setSelectedAnnouncement(announcement);
    if (!readIds.includes(announcement.id)) {
      addReadId(announcement.id);
    }
  };

  return (
    <>
      <header className="flex h-16 items-center justify-between border-b bg-card px-4 sm:px-6 lg:px-8 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <SidebarTrigger />
          <h1 className="text-lg font-semibold font-headline hidden md:block">Notice Board</h1>
        </div>
        <div className="flex items-center gap-4">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full relative">
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                    {unreadCount}
                  </span>
                )}
                <span className="sr-only">Notifications</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80" align="end">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium leading-none">Notifications</h4>
                  <p className="text-sm text-muted-foreground">
                    You have {unreadCount} unread messages.
                  </p>
                </div>
                <div className="grid gap-2">
                  {recentUnread.length > 0 ? (
                    recentUnread.map((ann) => (
                      <button
                        key={ann.id}
                        className="flex items-start gap-4 p-2 rounded-lg hover:bg-accent text-left w-full"
                        onClick={() => handleNotificationClick(ann)}
                      >
                        <div className="w-2.5 h-2.5 mt-1.5 rounded-full bg-primary flex-shrink-0" />
                        <div className="grid gap-1">
                          <p className="text-sm font-medium line-clamp-1">{ann.title}</p>
                          <p className="text-sm text-muted-foreground line-clamp-2">{ann.content}</p>
                        </div>
                      </button>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-4">No new notifications</p>
                  )}
                </div>
              </div>
            </PopoverContent>
          </Popover>
          <Avatar className="h-9 w-9">
              <AvatarImage src="https://placehold.co/40x40.png" alt="User" data-ai-hint="person face" />
              <AvatarFallback>CC</AvatarFallback>
          </Avatar>
        </div>
      </header>
      {selectedAnnouncement && (
         <AnnouncementDetail
            announcement={selectedAnnouncement}
            isOpen={!!selectedAnnouncement}
            onOpenChange={(isOpen) => {
              if (!isOpen) {
                setSelectedAnnouncement(null);
              }
            }}
            categoryIcon={<></>}
        />
      )}
    </>
  );
}
