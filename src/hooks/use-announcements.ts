
'use client';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Announcement } from '@/lib/types';
import { announcements as initialAnnouncements } from '@/lib/data';

interface AnnouncementState {
  announcements: Announcement[];
  addAnnouncement: (announcement: Omit<Announcement, 'id' | 'createdAt' | 'read'>) => void;
  setAnnouncements: (announcements: Announcement[]) => void;
}

export const useAnnouncements = create<AnnouncementState>()(
  persist(
    (set) => ({
      announcements: initialAnnouncements,
      addAnnouncement: (announcement) =>
        set((state) => {
            const newAnnouncement: Announcement = {
                ...announcement,
                id: (state.announcements.length + 1).toString(),
                createdAt: new Date().toISOString(),
                read: false,
            };
            return { announcements: [newAnnouncement, ...state.announcements] };
        }),
      setAnnouncements: (announcements) => set({ announcements }),
    }),
    {
      name: 'announcement-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
