
'use client';

import { useState, useMemo, type FC } from 'react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';
import type { Announcement } from '@/lib/types';
import { AnnouncementCard } from './announcement-card';
import { PostNoticeDialog } from './post-notice-dialog';
import { Button } from '../ui/button';
import { PlusCircle } from 'lucide-react';

interface AnnouncementListProps {
  initialAnnouncements: Announcement[];
  isMinimal?: boolean;
}

export const AnnouncementList: FC<AnnouncementListProps> = ({ initialAnnouncements, isMinimal = false }) => {
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isPostNoticeOpen, setPostNoticeOpen] = useState(false);

  const handlePostNotice = (newAnnouncement: Omit<Announcement, 'id' | 'createdAt'>) => {
    const announcement: Announcement = {
      ...newAnnouncement,
      id: (announcements.length + 1).toString(),
      createdAt: new Date().toISOString(),
    };
    setAnnouncements([announcement, ...announcements]);
  };

  const filteredAnnouncements = useMemo(() => {
    return announcements
      .filter((ann) => {
        if (isMinimal || categoryFilter === 'All') return true;
        return ann.category === categoryFilter;
      })
      .filter((ann) => {
        if (isMinimal || searchTerm === '') return true;
        return (
          ann.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ann.content.toLowerCase().includes(searchTerm.toLowerCase())
        );
      });
  }, [announcements, searchTerm, categoryFilter, isMinimal]);

  if (isMinimal) {
    return (
       <div className="space-y-8">
        {filteredAnnouncements.map((ann) => (
          <AnnouncementCard key={ann.id} announcement={ann} />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-8">
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold tracking-tight">Announcements</h2>
          <p className="text-muted-foreground">Stay updated with the latest news and events on campus.</p>
        </div>
         <Button onClick={() => setPostNoticeOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Post Notice
        </Button>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search announcements..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Categories</SelectItem>
            <SelectItem value="Events">Events</SelectItem>
            <SelectItem value="Deadlines">Deadlines</SelectItem>
            <SelectItem value="General">General</SelectItem>
            <SelectItem value="Sports">Sports</SelectItem>
            <SelectItem value="Examination">Examination</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filteredAnnouncements.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredAnnouncements.map((ann) => (
            <AnnouncementCard key={ann.id} announcement={ann} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <h3 className="text-xl font-semibold">No Announcements Found</h3>
          <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
        </div>
      )}
      <PostNoticeDialog
        isOpen={isPostNoticeOpen}
        onOpenChange={setPostNoticeOpen}
        onPost={handlePostNotice}
      />
    </div>
  );
};
