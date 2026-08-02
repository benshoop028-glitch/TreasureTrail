import { firebaseEnabled } from '../services/firebase';
import { firestoreListingRepository } from './firestoreListingRepository';
import { localListingRepository } from './localListingRepository';

export const listingRepository = firebaseEnabled
  ? firestoreListingRepository
  : localListingRepository;
