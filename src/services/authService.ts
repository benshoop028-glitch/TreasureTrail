import {
  GoogleAuthProvider,
  OAuthProvider,
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth, firebaseEnabled } from './firebase';
import type { AppUser } from '../types/user';

function toAppUser(user: User): AppUser {
  return {
    id: user.uid,
    email: user.email ?? '',
    displayName: user.displayName ?? 'Treasure Hunter',
    photoUrl: user.photoURL ?? undefined,
  };
}

export const authService = {
  enabled: firebaseEnabled,

  subscribe(callback: (user: AppUser | null) => void) {
    if (!auth) {
      callback(null);
      return () => undefined;
    }

    return onAuthStateChanged(auth, (user) => callback(user ? toAppUser(user) : null));
  },

  async signUp(email: string, password: string, displayName: string) {
    if (!auth) throw new Error('Firebase authentication is not configured.');
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName });
    return toAppUser(result.user);
  },

  async signIn(email: string, password: string) {
    if (!auth) throw new Error('Firebase authentication is not configured.');
    const result = await signInWithEmailAndPassword(auth, email, password);
    return toAppUser(result.user);
  },

  async signInWithGoogle() {
    if (!auth) throw new Error('Firebase authentication is not configured.');
    const result = await signInWithPopup(auth, new GoogleAuthProvider());
    return toAppUser(result.user);
  },

  async signInWithApple() {
    if (!auth) throw new Error('Firebase authentication is not configured.');
    const provider = new OAuthProvider('apple.com');
    provider.addScope('email');
    provider.addScope('name');
    const result = await signInWithPopup(auth, provider);
    return toAppUser(result.user);
  },

  async signOut() {
    if (auth) await signOut(auth);
  },
};
