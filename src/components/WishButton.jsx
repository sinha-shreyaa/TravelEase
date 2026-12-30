import { useApp } from '../context/AppContext';
export default function WishButton({ id, className = '' }) {
  const { wishlist, toggleWish } = useApp();
  const saved = wishlist.includes(id);
  return (
    <button onClick={() => toggleWish(id)} aria-pressed={saved} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
      className={`h-10 w-10 rounded-full bg-white text-xl shadow transition hover:scale-110 ${saved ? 'text-rose-600' : 'text-slate-500'} ${className}`}>
      {saved ? '♥' : '♡'}
    </button>
  );
}
