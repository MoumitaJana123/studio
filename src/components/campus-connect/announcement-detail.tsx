
'use client';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Announcement } from '@/lib/types';
import { format } from 'date-fns';
import { Download, Sparkles, Loader2, Bookmark } from 'lucide-react';
import { summarizeAnnouncement } from '@/app/actions';
import { Separator } from '@/components/ui/separator';
import { useSavedAnnouncements } from '@/hooks/use-saved-announcements';
import { useDownloadedAnnouncements } from '@/hooks/use-downloaded-announcements';

export const AnnouncementDetail = ({
  announcement,
  isOpen,
  onOpenChange,
  categoryIcon
}: {
  announcement: Announcement;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  categoryIcon: React.ReactNode
}) => {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { savedIds, toggleSave } = useSavedAnnouncements();
  const { addDownloadedId } = useDownloadedAnnouncements();
  
  const isSaved = savedIds.includes(announcement.id);

  const handleSummarize = async () => {
    setIsLoading(true);
    setSummary('');
    try {
      const result = await summarizeAnnouncement({ announcementContent: announcement.content });
      setSummary(result.summary);
    } catch (error) {
      console.error('Error summarizing announcement:', error);
      setSummary('Sorry, we couldn\'t generate a summary at this time.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadNotice = () => {
    addDownloadedId(announcement.id);
    const blob = new Blob([`Title: ${announcement.title}\n\n${announcement.content}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${announcement.title.replace(/ /g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadAttachment = () => {
    addDownloadedId(announcement.id);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90svh] flex flex-col">
        <DialogHeader>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {categoryIcon}
            <span>{announcement.category}</span>
          </div>
          <DialogTitle className="text-2xl font-headline mt-2">{announcement.title}</DialogTitle>
          <div className="flex items-center gap-4 pt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={announcement.author.avatarUrl} alt={announcement.author.name} data-ai-hint="person" />
                  <AvatarFallback>{announcement.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{announcement.author.name}</span>
              </div>
              <span>&bull;</span>
              <span>{format(new Date(announcement.createdAt), 'MMMM d, yyyy')}</span>
          </div>
        </DialogHeader>
        <div className="py-4 text-sm leading-relaxed overflow-y-auto flex-grow">
          <p className="whitespace-pre-wrap">{announcement.content}</p>
        </div>
        {announcement.content.length > 300 && (
          <>
            <Separator />
            <div className="pt-4 space-y-4">
              <Button onClick={handleSummarize} disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                {isLoading ? 'Generating...' : 'Generate AI Summary'}
              </Button>
              {summary && (
                <div className="p-4 bg-accent/50 rounded-lg border border-accent">
                    <h3 className="font-semibold mb-2 flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary"/> TL;DR Summary</h3>
                    <p className="text-sm text-accent-foreground">{summary}</p>
                </div>
              )}
            </div>
          </>
        )}
        <DialogFooter className="mt-auto pt-4 border-t flex justify-between w-full">
            <div>
                 <Button variant="outline" onClick={() => toggleSave(announcement.id)}>
                    <Bookmark className={`mr-2 h-4 w-4 ${isSaved ? 'fill-primary text-primary' : ''}`} />
                    {isSaved ? 'Saved' : 'Save'}
                </Button>
            </div>
            <div className="flex gap-2">
                {announcement.attachments && announcement.attachments.length > 0 ? (
                    <Button variant="outline" asChild>
                      <a href={announcement.attachments[0].url} download={announcement.attachments[0].name} onClick={handleDownloadAttachment}>
                        <Download className="mr-2 h-4 w-4" />
                        Download Attachment
                      </a>
                    </Button>
                ) : (
                    <Button variant="outline" onClick={handleDownloadNotice}>
                        <Download className="mr-2 h-4 w-4" />
                        Download Notice
                    </Button>
                )}
                <Button onClick={() => onOpenChange(false)}>Close</Button>
            </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
