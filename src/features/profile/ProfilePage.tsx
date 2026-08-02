import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { useAppStore } from '../../store/useAppStore';
import { useAuthContext } from '../auth/AuthContext';

export function ProfilePage() {
  const navigate = useNavigate();
  const { user, enabled } = useAuthContext();
  const { savedIds, trailIds, createdListings } = useAppStore();

  return (
    <main className="page profile">
      <div className="page-head"><h1>PROFILE</h1></div>
      <img className="avatar" src={user?.photoUrl ?? '/profile.jpg'} alt="" />
      <h2>{user?.displayName ?? 'Treasure Hunter'}</h2>
      <p>{user?.email ?? 'Collector. Explorer. Dreamer.'}</p>

      <div className="stats">
        <div><b>{savedIds.length}</b><span>SAVED</span></div>
        <div><b>{trailIds.length}</b><span>TRAIL STOPS</span></div>
        <div><b>{createdListings.length}</b><span>LOCAL DRAFTS</span></div>
      </div>

      <section className="profile-menu">
        <button onClick={() => navigate('/post')}><span>＋</span><b>Post a Sale</b><i>›</i></button>
        <button><span>♧</span><b>Treasure Alerts</b><i>›</i></button>
        <button><span>⚙</span><b>Settings</b><i>›</i></button>
        {enabled && user && (
          <button onClick={() => void authService.signOut()}><span>↪</span><b>Sign Out</b><i>›</i></button>
        )}
        {enabled && !user && (
          <button onClick={() => navigate('/signin')}><span>→</span><b>Sign In</b><i>›</i></button>
        )}
      </section>
    </main>
  );
}
