import { Link } from 'react-router-dom';
import Grid from '../components/Grid';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { destinations } from '../data/destinations';
export default function Wishlist() {
  const { wishlist } = useApp();
  const items = destinations.filter((d) => wishlist.includes(d.id));
  return (
    <section className="section"><h1 className="mb-6 text-4xl">Wishlist</h1>
      {items.length ? <Grid items={items} /> : <EmptyState title="Nothing saved yet" text="Tap the heart on a destination to keep it here."><Link className="btn" to="/destinations">Browse destinations</Link></EmptyState>}
    </section>
  );
}
