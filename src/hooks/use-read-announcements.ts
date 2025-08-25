
'use client';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface ReadAnnouncementsState {
  readIds: string[];
  addReadId: (id: string) => void;
}

export const useReadAnnouncements = create<ReadAnnouncementsState>()(
  persist(
    (set) => ({
      readIds: [],
      addReadId: (id: string) =>
        set((state) => ({
          readIds: state.readIds.includes(id) ? state.readIds : [...state.readIds, id],
        })),
    }),
    {
      name: 'read-announcements-storage', 
      storage: createJSONStorage(() => localStorage), 
    }
  )
);
