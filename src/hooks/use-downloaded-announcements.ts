
'use client';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface DownloadedAnnouncementsState {
  downloadedIds: string[];
  addDownloadedId: (id: string) => void;
}

export const useDownloadedAnnouncements = create<DownloadedAnnouncementsState>()(
  persist(
    (set) => ({
      downloadedIds: [],
      addDownloadedId: (id: string) =>
        set((state) => ({
            downloadedIds: state.downloadedIds.includes(id) ? state.downloadedIds : [...state.downloadedIds, id],
        })),
    }),
    {
      name: 'downloaded-announcements-storage', 
      storage: createJSONStorage(() => localStorage), 
    }
  )
);
