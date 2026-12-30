import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Grid from '../components/Grid';
import EmptyState from '../components/EmptyState';
import { categories, destinations } from '../data/destinations';
export default function Destinations() {
  const [params, setParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 500); return () => clearTimeout(t); }, []);
  const q = params.get('q') || '', category = params.get('category') || '', sort = params.get('sort') || '';
  const update = (key, value) => {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next, { replace: true });
  };
  const list = destinations.filter((d) => d.name.toLowerCase().includes(q.trim().toLowerCase()) && (!category || d.category === category));
  if (sort) list.sort((a, b) => (sort === 'low' ? a.price - b.price : b.price - a.price));
  return (
    <section className="section">
      <h1 className="mb-6 text-4xl">Destinations</h1>
      <div className="mb-8 grid gap-3 md:grid-cols-3">
        <input className="input" aria-label="Search by name" placeholder="Search by name" value={q} onChange={(e) => update('q', e.target.value)} />
        <select className="input" aria-label="Category" value={category} onChange={(e) => update('category', e.target.value)}>
          <option value="">All categories</option>{categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="input" aria-label="Sort by price" value={sort} onChange={(e) => update('sort', e.target.value)}>
          <option value="">Recommended</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
        </select>
      </div>
      {loading ? (
        <div role="status" aria-label="Loading destinations" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{[1, 2, 3].map((i) => <div key={i} className="h-80 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />)}</div>
      ) : list.length ? <Grid items={list} /> : (
        <EmptyState title="No destinations match" text="Try another name or category."><button className="btn" onClick={() => setParams({})}>Clear filters</button></EmptyState>
      )}
    </section>
  );
}
