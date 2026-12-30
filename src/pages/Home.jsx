import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Grid from '../components/Grid';
import Img from '../components/Img';
import Newsletter from '../components/Newsletter';
import { destinations, heroImage, money } from '../data/destinations';
const reasons = [['Clear prices', 'One per-person price, shown before you book.'], ['Planned days', 'Stays, transfers and highlights are arranged together.'], ['Easy changes', 'Cancel a saved booking from My Bookings in two clicks.']];
const reviews = [['Aditi R.', 'The Manali plan left us free time without any guesswork.'], ['Karan M.', 'Comparing trips by price made our choice quick.'], ['Sara T.', 'Agra at sunrise was worth the early alarm.']];
export default function Home() {
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const search = (e) => { e.preventDefault(); navigate(`/destinations?q=${encodeURIComponent(q.trim())}`); };
  return (
    <>
      <section className="relative flex min-h-[32rem] items-end bg-deep bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to top, rgba(11,52,55,.9), rgba(11,52,55,.15)), url(${heroImage})` }}>
        <div className="wrap w-full py-12">
          <h1 className="max-w-2xl text-5xl font-extrabold !text-white sm:text-7xl">Go somewhere worth remembering</h1>
          <p className="mt-4 max-w-lg text-lg text-white">Beaches, mountains and old cities, packaged so you can book in minutes.</p>
          <form onSubmit={search} className="mt-8 flex max-w-xl flex-col gap-2 rounded-3xl bg-white p-2 dark:bg-slate-900 sm:flex-row sm:rounded-full">
            <input className="input !rounded-full !border-0" aria-label="Search destinations" placeholder="Try Bali or Rome" value={q} onChange={(e) => setQ(e.target.value)} />
            <button className="btn">Search</button>
          </form>
        </div>
      </section>
      <section className="section">
        <div className="mb-8 flex items-end justify-between gap-4"><h2 className="text-3xl">Popular destinations</h2><Link className="btn-alt" to="/destinations">See all</Link></div>
        <Grid items={destinations.filter((d) => !d.featured).slice(0, 3)} />
      </section>
      <section className="section !pt-0">
        <h2 className="mb-8 text-3xl">Featured tour packages</h2>
        <div className="space-y-4">{destinations.filter((d) => d.featured).map((d) => (
          <Link key={d.id} to={`/destinations/${d.id}`} className="card flex flex-col gap-5 !p-4 transition hover:shadow-lg sm:flex-row sm:items-center">
            <Img src={d.image} alt={d.name} className="h-40 rounded-xl sm:w-56" />
            <div className="flex-1"><h3 className="text-2xl">{d.name} in {d.days} days</h3><p className="text-sm">{d.highlights.join(', ')}</p></div>
            <p className="text-lg font-bold">{money(d.price)}</p>
          </Link>))}
        </div>
      </section>
      <section className="section !pt-0"><h2 className="mb-8 text-3xl">Why choose us</h2>
        <div className="grid gap-8 md:grid-cols-3">{reasons.map(([t, x]) => <div key={t} className="border-t-4 border-sun pt-4"><h3 className="text-xl">{t}</h3><p>{x}</p></div>)}</div>
      </section>
      <section className="section !pt-0"><h2 className="text-3xl">What travellers say</h2><p className="mb-8 text-sm">Sample testimonials for this demo.</p>
        <div className="grid gap-4 md:grid-cols-3">{reviews.map(([n, x]) => <figure key={n} className="card"><blockquote>“{x}”</blockquote><figcaption className="mt-3 text-sm font-bold">{n}</figcaption></figure>)}</div>
      </section>
      <Newsletter />
    </>
  );
}
