import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { firebaseEnabled, storage } from './firebase';

export const storageService = {
  enabled: firebaseEnabled,

  async uploadListingPhoto(file: File, userId: string) {
    if (!storage) return URL.createObjectURL(file);

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
    const path = `listing-images/${userId}/${Date.now()}-${safeName}`;
    const snapshot = await uploadBytes(ref(storage, path), file, {
      contentType: file.type,
    });
    return getDownloadURL(snapshot.ref);
  },
};
