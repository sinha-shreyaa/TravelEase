import { Link, useParams } from 'react-router-dom';
import Img from '../components/Img';
import WishButton from '../components/WishButton';
import NotFound from './NotFound';
import { findDestination, money } from '../data/destinations';
const List = ({ title, items }) => <div className="mt-8"><h2 className="mb-3 text-2xl">{title}</h2><ul className="list-disc space-y-1 pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul></div>;
export default function Details() {
  const d = findDestination(useParams().id);
  if (!d) return <NotFound />;
  return (
    <article className="section">
      <Img src={d.image} alt={d.name} className="h-72 rounded-3xl sm:h-[28rem]" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div>
          <h1 className="text-4xl sm:text-5xl">{d.name}</h1><p className="mt-1">{d.location}, {d.category}</p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">{d.description}</p>
          <List title="Travel highlights" items={d.highlights} /><List title="Facilities" items={d.facilities} />
        </div>
        <aside className="card h-fit lg:sticky lg:top-24">
          <p className="text-3xl font-extrabold">{money(d.price)}</p><p>per person, {d.days} days / {d.days - 1} nights</p>
          <div className="mt-5 flex items-center gap-3"><Link className="btn flex-1" to={`/book/${d.id}`}>Book now</Link><WishButton id={d.id} /></div>
        </aside>
      </div>
    </article>
  );
}
