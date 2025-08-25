
'use client';

import { useState, useMemo, type FC, useEffect } from 'react';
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
import { useAnnouncements } from '@/hooks/use-announcements';


export const AnnouncementList: FC<{ initialAnnouncements: Announcement[] }> = ({ initialAnnouncements }) => {
  const { announcements, setAnnouncements } = useAnnouncements();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  
  useEffect(() => {
    // Initialize the store with server-side data only on first load if it's empty
    if (useAnnouncements.getState().announcements.length === 0) {
      setAnnouncements(initialAnnouncements);
    }
  }, [initialAnnouncements, setAnnouncements]);

  const filteredAnnouncements = useMemo(() => {
    return announcements
      .filter((ann) => {
        if (categoryFilter === 'All') return true;
        return ann.category === categoryFilter;
      })
      .filter((ann) => {
        if (searchTerm === '') return true;
        return (
          ann.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ann.content.toLowerCase().includes(searchTerm.toLowerCase())
        );
      });
  }, [announcements, searchTerm, categoryFilter]);

  return (
    <div className="space-y-8">
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold tracking-tight">Announcements</h2>
          <p className="text-muted-foreground">Stay updated with the latest news and events on campus.</p>
        </div>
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
    </div>
  );
};
