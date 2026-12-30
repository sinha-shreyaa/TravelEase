import { Link } from 'react-router-dom';
import Img from './Img';
import WishButton from './WishButton';
import { money } from '../data/destinations';
export default function DestinationCard({ d }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900">
      <div className="relative"><Img src={d.image} alt={`${d.name}, ${d.location}`} className="h-56" /><WishButton id={d.id} className="absolute right-3 top-3" /></div>
      <div className="p-5">
        <h3 className="text-xl">{d.name}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">{d.location}, {d.days} days</p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <p className="font-bold">{money(d.price)} <span className="text-xs font-normal">per person</span></p>
          <Link className="btn !px-4 !py-2" to={`/destinations/${d.id}`}>View details</Link>
        </div>
      </div>
    </article>
  );
}
