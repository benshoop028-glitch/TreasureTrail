import {
  Timestamp,
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../services/firebase';
import type { Listing } from '../types/listing';
import type { ListingRepository } from './listingRepository';

const COLLECTION = 'listings';

function fromFirestore(id: string, data: Record<string, unknown>): Listing {
  return {
    id,
    title: String(data.title ?? ''),
    type: data.type as Listing['type'],
    latitude: Number(data.latitude ?? 0),
    longitude: Number(data.longitude ?? 0),
    distanceMiles: Number(data.distanceMiles ?? 0),
    hours: String(data.hours ?? ''),
    dates: String(data.dates ?? ''),
    image: String(data.image ?? '/yard.jpg'),
    color: String(data.color ?? '#C85B36'),
    icon: String(data.icon ?? '🏷'),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    address: String(data.address ?? ''),
    crowd: String(data.crowd ?? 'New'),
    parking: String(data.parking ?? 'Not provided'),
    bestTime: String(data.bestTime ?? 'Not provided'),
    seller: String(data.seller ?? 'Local Seller'),
  };
}

export const firestoreListingRepository: ListingRepository = {
  async list() {
    if (!db) throw new Error('Firestore is not configured.');
    const snapshot = await getDocs(
      query(collection(db, COLLECTION), orderBy('createdAt', 'desc')),
    );
    return snapshot.docs.map((item) => fromFirestore(item.id, item.data()));
  },

  async create(listing, ownerId) {
    if (!db) throw new Error('Firestore is not configured.');
    const { id: _ignored, ...payload } = listing;
    const created = await addDoc(collection(db, COLLECTION), {
      ...payload,
      ownerId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      status: 'active',
    });
    return { ...listing, id: created.id };
  },

  async get(id) {
    if (!db) throw new Error('Firestore is not configured.');
    const snapshot = await getDoc(doc(db, COLLECTION, id));
    return snapshot.exists() ? fromFirestore(snapshot.id, snapshot.data()) : null;
  },
};
