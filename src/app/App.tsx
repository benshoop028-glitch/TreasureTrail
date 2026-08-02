import { Route, Routes } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { ListingSheet } from '../components/ListingSheet';
import { sampleListings } from '../data/sampleListings';
import { AuthProvider } from '../features/auth/AuthContext';
import { ProtectedRoute } from '../features/auth/ProtectedRoute';
import { SignInPage } from '../features/auth/SignInPage';
import { SignUpPage } from '../features/auth/SignUpPage';
import { HomePage } from '../features/discovery/HomePage';
import { ExplorePage } from '../features/discovery/ExplorePage';
import { PostPage } from '../features/post/PostPage';
import { ProfilePage } from '../features/profile/ProfilePage';
import { SavedPage } from '../features/saved/SavedPage';
import { TrailPage } from '../features/trail/TrailPage';
import { useAppStore } from '../store/useAppStore';

export function App() {
  const createdListings = useAppStore((state) => state.createdListings);
  const listings = [...createdListings, ...sampleListings];

  return (
    <AuthProvider>
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/trail" element={<TrailPage />} />
          <Route path="/saved" element={<SavedPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route
            path="/post"
            element={
              <ProtectedRoute>
                <PostPage />
              </ProtectedRoute>
            }
          />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} />
        </Routes>
        <BottomNav />
        <ListingSheet listings={listings} />
      </div>
    </AuthProvider>
  );
}
