
'use client';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface SavedAnnouncementsState {
  savedIds: string[];
  toggleSave: (id: string) => void;
}

export const useSavedAnnouncements = create<SavedAnnouncementsState>()(
  persist(
    (set) => ({
      savedIds: [],
      toggleSave: (id: string) =>
        set((state) => {
          const isSaved = state.savedIds.includes(id);
          if (isSaved) {
            return { savedIds: state.savedIds.filter((savedId) => savedId !== id) };
          } else {
            return { savedIds: [...state.savedIds, id] };
          }
        }),
    }),
    {
      name: 'saved-announcements-storage', 
      storage: createJSONStorage(() => localStorage), 
    }
  )
);
