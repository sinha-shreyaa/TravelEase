import { Link } from 'react-router-dom';
const blocks = [
  ['Our mission', 'Make planning a trip simple and honest, with prices and inclusions you can read at a glance.'],
  ['Our vision', 'A place where first-time and frequent travellers discover somewhere new with confidence.'],
  ['Our services', 'Holiday packages, hotel stays, airport transfers and guided experiences.'],
  ['Why travel with us', 'Hand-picked destinations, clear itineraries and bookings you can manage yourself.'],
];
export default function About() {
  return (
    <section className="section">
      <h1 className="text-4xl sm:text-5xl">About TravelEase</h1>
      <p className="mt-4 max-w-2xl text-lg">TravelEase is a travel booking and discovery platform that brings destinations, packages and your plans into one place.</p>
      <div className="my-10 grid gap-4 sm:grid-cols-2">{blocks.map(([t, x]) => <div key={t} className="card"><h2 className="mb-2 text-2xl">{t}</h2><p>{x}</p></div>)}</div>
      <Link className="btn" to="/destinations">Explore destinations</Link>
    </section>
  );
}
