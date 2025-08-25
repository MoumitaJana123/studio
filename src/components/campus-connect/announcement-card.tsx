
'use client';
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { Announcement } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Calendar, Clock, Megaphone, Trophy, Bookmark, FileText } from 'lucide-react';
import { AnnouncementDetail } from './announcement-detail';
import { Button } from '../ui/button';
import { useSavedAnnouncements } from '@/hooks/use-saved-announcements';
import { useReadAnnouncements } from '@/hooks/use-read-announcements';

const categoryDetails: { [key: string]: { icon: React.ReactNode; variant: "default" | "secondary" | "destructive" | "outline" } } = {
  Events: { icon: <Calendar className="h-4 w-4 mr-1" />, variant: 'default' },
  Deadlines: { icon: <Clock className="h-4 w-4 mr-1" />, variant: 'destructive' },
  General: { icon: <Megaphone className="h-4 w-4 mr-1" />, variant: 'secondary' },
  Sports: { icon: <Trophy className="h-4 w-4 mr-1" />, variant: 'outline' },
  Examination: { icon: <FileText className="h-4 w-4 mr-1" />, variant: 'default' },
};

export const AnnouncementCard = ({ announcement }: { announcement: Announcement }) => {
  const { readIds, addReadId } = useReadAnnouncements();
  const [isDetailOpen, setDetailOpen] = useState(false);
  const { title, author, category, createdAt, content, id } = announcement;
  const { savedIds, toggleSave } = useSavedAnnouncements();
  
  const isRead = readIds.includes(id);
  const isSaved = savedIds.includes(id);
  const categoryInfo = categoryDetails[category];

  const handleOpenDetail = () => {
    setDetailOpen(true);
    if (!isRead) {
      addReadId(id);
    }
  };

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSave(id);
  };

  return (
    <>
      <Card 
        className="flex flex-col h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 overflow-hidden" 
      >
        <div className='flex flex-col flex-grow cursor-pointer' onClick={handleOpenDetail}>
            <CardHeader>
            <div className="flex justify-between items-start">
                <Badge variant={categoryInfo.variant}>{categoryInfo.icon}{category}</Badge>
                <div className='flex items-center gap-2'>
                    {!isRead && (
                    <div className="h-2.5 w-2.5 rounded-full bg-primary" title="Unread"></div>
                    )}
                </div>
            </div>
            <CardTitle className="text-lg font-headline pt-3">{title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow pb-4">
            <p className="text-sm text-muted-foreground line-clamp-3">{content}</p>
            </CardContent>
        </div>
        <CardFooter className="flex justify-between items-center text-xs text-muted-foreground bg-card pt-4">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={author.avatarUrl} alt={author.name} data-ai-hint="person" />
              <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{author.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>{formatDistanceToNow(new Date(createdAt), { addSuffix: true })}</span>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleBookmarkClick} title={isSaved ? "Remove from saved" : "Save announcement"}>
                <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-primary text-primary' : ''}`} />
            </Button>
          </div>
        </CardFooter>
      </Card>
      <AnnouncementDetail
        announcement={announcement}
        isOpen={isDetailOpen}
        onOpenChange={setDetailOpen}
        categoryIcon={categoryDetails[category].icon}
      />
    </>
  );
};
