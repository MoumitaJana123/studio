'use client';
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type { Announcement } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import { Calendar, Clock, Megaphone, Trophy } from 'lucide-react';
import { AnnouncementDetail } from './announcement-detail';

const categoryDetails: { [key: string]: { icon: React.ReactNode; variant: "default" | "secondary" | "destructive" | "outline" } } = {
  Events: { icon: <Calendar className="h-4 w-4 mr-1" />, variant: 'default' },
  Deadlines: { icon: <Clock className="h-4 w-4 mr-1" />, variant: 'destructive' },
  General: { icon: <Megaphone className="h-4 w-4 mr-1" />, variant: 'secondary' },
  Sports: { icon: <Trophy className="h-4 w-4 mr-1" />, variant: 'outline' },
};

export const AnnouncementCard = ({ announcement }: { announcement: Announcement }) => {
  const [isRead, setIsRead] = useState(announcement.read);
  const [isDetailOpen, setDetailOpen] = useState(false);
  const { title, author, category, createdAt, content } = announcement;
  
  const categoryInfo = categoryDetails[category];

  const handleOpenDetail = () => {
    setDetailOpen(true);
    setIsRead(true);
  };

  return (
    <>
      <Card 
        className="flex flex-col h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 overflow-hidden cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none" 
        onClick={handleOpenDetail} 
        role="button" 
        tabIndex={0} 
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleOpenDetail()}
      >
        <CardHeader>
          <div className="flex justify-between items-start">
            <Badge variant={categoryInfo.variant}>{categoryInfo.icon}{category}</Badge>
            {!isRead && (
              <div className="h-2.5 w-2.5 rounded-full bg-primary" title="Unread"></div>
            )}
          </div>
          <CardTitle className="text-lg font-headline pt-3">{title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow pb-4">
          <p className="text-sm text-muted-foreground line-clamp-3">{content}</p>
        </CardContent>
        <CardFooter className="flex justify-between items-center text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={author.avatarUrl} alt={author.name} data-ai-hint="person" />
              <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{author.name}</span>
          </div>
          <span>{formatDistanceToNow(new Date(createdAt), { addSuffix: true })}</span>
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
