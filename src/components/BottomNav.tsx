import { NavLink } from 'react-router-dom';

const tabs = [
  ['/', '⌂', 'Home'],
  ['/explore', '⌖', 'Explore'],
  ['/trail', '＋', 'My Trail'],
  ['/saved', '♡', 'Saved'],
  ['/profile', '♙', 'Profile'],
] as const;

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      {tabs.map(([to, icon, label]) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `nav-item ${isActive ? 'active' : ''} ${to === '/trail' ? 'trail-nav' : ''}`
          }
          end={to === '/'}
        >
          <span>{icon}</span>
          <small>{label}</small>
        </NavLink>
      ))}
    </nav>
  );
}
