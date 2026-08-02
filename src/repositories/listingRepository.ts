import type { Listing } from '../types/listing';

export interface ListingRepository {
  list(): Promise<Listing[]>;
  create(listing: Listing, ownerId: string): Promise<Listing>;
  get(id: string): Promise<Listing | null>;
}
