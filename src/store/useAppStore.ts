import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Listing } from '../types/listing';

interface AppState {
  savedIds: string[];
  trailIds: string[];
  createdListings: Listing[];
  selectedListingId: string | null;
  toggleSaved: (id: string) => void;
  addToTrail: (id: string) => void;
  removeFromTrail: (id: string) => void;
  addListing: (listing: Listing) => void;
  selectListing: (id: string | null) => void;
  optimizeTrail: (listings: Listing[]) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      savedIds: [],
      trailIds: ['e1', 'e2', 'e5'],
      createdListings: [],
      selectedListingId: null,
      toggleSaved: (id) =>
        set((state) => ({
          savedIds: state.savedIds.includes(id)
            ? state.savedIds.filter((item) => item !== id)
            : [...state.savedIds, id],
        })),
      addToTrail: (id) =>
        set((state) => ({
          trailIds: state.trailIds.includes(id)
            ? state.trailIds
            : [...state.trailIds, id],
        })),
      removeFromTrail: (id) =>
        set((state) => ({
          trailIds: state.trailIds.filter((item) => item !== id),
        })),
      addListing: (listing) =>
        set((state) => ({
          createdListings: [listing, ...state.createdListings],
        })),
      selectListing: (id) => set({ selectedListingId: id }),
      optimizeTrail: (listings) => {
        const lookup = new Map(listings.map((item) => [item.id, item]));
        const sorted = [...get().trailIds].sort(
          (a, b) =>
            (lookup.get(a)?.distanceMiles ?? 999) -
            (lookup.get(b)?.distanceMiles ?? 999),
        );
        set({ trailIds: sorted });
      },
    }),
    { name: 'treasuretrail-store' },
  ),
);
