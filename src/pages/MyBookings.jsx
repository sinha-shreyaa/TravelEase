import { useState } from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { findDestination, money } from '../data/destinations';
export default function MyBookings() {
  const { bookings, cancelBooking } = useApp();
  const [confirmId, setConfirmId] = useState('');
  return (
    <section className="section max-w-3xl"><h1 className="mb-6 text-4xl">My Bookings</h1>
      {!bookings.length && <EmptyState title="No bookings yet" text="Your confirmed trips will appear here."><Link className="btn" to="/destinations">Find a trip</Link></EmptyState>}
      <div className="space-y-4">{bookings.map((b) => (
        <article key={b.id} className="card">
          <h2 className="text-2xl">{findDestination(b.destinationId)?.name ?? 'Unavailable destination'}</h2>
          <p>{b.date}, {b.travellers} traveller(s), {money(b.total)}</p>
          <p className="break-words text-sm">{b.name}, {b.email}, {b.phone}<br />Reference {b.id}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {confirmId === b.id ? <>
              <button className="btn !bg-rose-700" onClick={() => cancelBooking(b.id)}>Yes, cancel it</button>
              <button className="btn-alt" onClick={() => setConfirmId('')}>Keep booking</button>
            </> : <button className="btn-alt" onClick={() => setConfirmId(b.id)}>Cancel booking</button>}
          </div>
        </article>))}
      </div>
    </section>
  );
}
