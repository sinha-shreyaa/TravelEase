import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
const links = [['/', 'Home'], ['/destinations', 'Destinations'], ['/wishlist', 'Wishlist'], ['/bookings', 'My Bookings'], ['/about', 'About']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { dark, setDark, wishlist } = useApp();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <nav className="wrap flex flex-wrap items-center justify-between gap-y-2 py-3">
        <Link to="/" className="font-display text-2xl font-extrabold text-lagoon dark:text-sun">TravelEase</Link>
        <div className="flex gap-2 md:order-last">
          <button className="btn-alt !px-4 !py-2" onClick={() => setDark(!dark)}>{dark ? 'Light mode' : 'Dark mode'}</button>
          <button className="btn-alt !px-4 !py-2 md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        </div>
        <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-1 md:flex md:w-auto md:flex-row md:gap-6`}>
          {links.map(([to, label]) => (
            <li key={to}><NavLink to={to} className={({ isActive }) => `block py-2 text-sm font-semibold hover:text-lagoon dark:hover:text-sun ${isActive ? 'text-lagoon dark:text-sun' : ''}`}>
              {label}{to === '/wishlist' && wishlist.length > 0 && ` (${wishlist.length})`}
            </NavLink></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
