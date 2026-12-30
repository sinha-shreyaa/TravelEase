import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer className="bg-deep text-slate-300">
      <div className="wrap grid gap-8 py-12 sm:grid-cols-3">
        <div><p className="font-display text-2xl font-extrabold text-white">TravelEase</p><p className="mt-2 text-sm">Find a place, pick a date, pack your bag.</p></div>
        <div className="flex flex-col gap-2 text-sm">
          <Link to="/destinations">All destinations</Link><Link to="/wishlist">Wishlist</Link><Link to="/bookings">My Bookings</Link><Link to="/about">About us</Link>
        </div>
        <p className="text-sm">A portfolio demo. No payments are taken and no real trips are booked. © {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
