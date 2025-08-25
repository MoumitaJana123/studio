
'use client';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Announcement } from '@/lib/types';
import { announcements as initialAnnouncements } from '@/lib/data';

interface AnnouncementState {
  announcements: Announcement[];
  addAnnouncement: (announcement: Omit<Announcement, 'id' | 'createdAt' | 'read'>) => void;
  deleteAnnouncement: (id: string) => void;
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
                id: (state.announcements.length + 1).toString() + Date.now().toString(),
                createdAt: new Date().toISOString(),
                read: false,
            };
            return { announcements: [newAnnouncement, ...state.announcements] };
        }),
      deleteAnnouncement: (id: string) =>
        set((state) => ({
            announcements: state.announcements.filter((ann) => ann.id !== id),
        })),
      setAnnouncements: (announcements) => set({ announcements }),
    }),
    {
      name: 'announcement-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
