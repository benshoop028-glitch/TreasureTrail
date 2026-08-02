import { sampleListings } from '../data/sampleListings';
import type { Listing } from '../types/listing';
import type { ListingRepository } from './listingRepository';

const STORAGE_KEY = 'treasuretrail-local-listings';

function loadCreated(): Listing[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as Listing[];
  } catch {
    return [];
  }
}

export const localListingRepository: ListingRepository = {
  async list() {
    return [...loadCreated(), ...sampleListings];
  },

  async create(listing) {
    const created = loadCreated();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([listing, ...created]));
    return listing;
  },

  async get(id) {
    return (await this.list()).find((item) => item.id === id) ?? null;
  },
};
