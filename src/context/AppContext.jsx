import { createContext, useContext, useEffect, useRef, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);
export function AppProvider({ children }) {
  const [wishlist, setWishlist] = useLocalStorage('te_wishlist', []);
  const [bookings, setBookings] = useLocalStorage('te_bookings', []);
  const [dark, setDark] = useLocalStorage('te_dark', window.matchMedia('(prefers-color-scheme: dark)').matches);
  const [toast, setToast] = useState('');
  const timer = useRef();
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); document.documentElement.style.colorScheme = dark ? 'dark' : 'light'; }, [dark]);
  const notify = (msg) => { clearTimeout(timer.current); setToast(msg); timer.current = setTimeout(() => setToast(''), 3000); };
  const toggleWish = (id) => {
    const saved = wishlist.includes(id);
    setWishlist(saved ? wishlist.filter((x) => x !== id) : [...wishlist, id]);
    notify(saved ? 'Removed from wishlist' : 'Saved to wishlist');
  };
  const addBooking = (data) => {
    const booking = { ...data, id: `TE-${Date.now().toString(36).toUpperCase()}` };
    setBookings((b) => [booking, ...b]); notify('Booking confirmed'); return booking;
  };
  const cancelBooking = (id) => { setBookings((b) => b.filter((x) => x.id !== id)); notify('Booking cancelled'); };
  return (
    <Ctx.Provider value={{ wishlist, toggleWish, bookings, addBooking, cancelBooking, dark, setDark, notify }}>
      {children}
      <div role="status" aria-live="polite" className="fixed inset-x-4 bottom-4 z-50 flex justify-center pointer-events-none">
        {toast && <p className="rounded-full bg-deep px-5 py-3 text-sm font-semibold text-white shadow-lg dark:bg-sun dark:text-deep">{toast}</p>}
      </div>
    </Ctx.Provider>
  );
}
