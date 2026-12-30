import DestinationCard from './DestinationCard';
export default function Grid({ items }) {
  return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((d) => <DestinationCard key={d.id} d={d} />)}</div>;
}
