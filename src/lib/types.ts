export type Announcement = {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    avatarUrl: string;
  };
  category: 'Events' | 'Deadlines' | 'General' | 'Sports';
  createdAt: string;
  read: boolean;
  attachments?: { name: string; url: string }[];
};
