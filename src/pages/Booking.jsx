import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Field from '../components/Field';
import { useApp } from '../context/AppContext';
import { destinations, findDestination, money } from '../data/destinations';
import { today, validateBooking } from '../data/validation';
export default function Booking() {
  const { id } = useParams();
  const { addBooking } = useApp();
  const [form, setForm] = useState({ destinationId: findDestination(id) ? id : '', name: '', email: '', phone: '', date: '', travellers: 1 });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  const d = findDestination(form.destinationId);
  const change = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setErrors({ ...errors, [e.target.name]: '' }); };
  const submit = (e) => {
    e.preventDefault();
    const found = validateBooking(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    setDone(addBooking({ ...form, name: form.name.trim(), email: form.email.trim(), travellers: Number(form.travellers), total: d.price * Number(form.travellers) }));
  };
  if (done) return (
    <section className="section max-w-xl text-center"><div className="card">
      <h1 className="text-3xl">Booking confirmed</h1>
      <p className="mt-3">{done.name}, your trip to {findDestination(done.destinationId).name} on {done.date} is saved.</p>
      <p className="mt-2">Reference <b>{done.id}</b>, total {money(done.total)}</p>
      <Link className="btn mt-6" to="/bookings">View my bookings</Link>
    </div></section>
  );
  const props = (name) => ({ name, value: form[name], error: errors[name], onChange: change });
  return (
    <section className="section max-w-2xl">
      <h1 className="mb-6 text-4xl">Book your trip</h1>
      <form onSubmit={submit} noValidate className="card grid gap-4 sm:grid-cols-2">
        <Field label="Destination" as="select" {...props('destinationId')}><option value="">Select</option>{destinations.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</Field>
        <Field label="Traveller name" autoComplete="name" {...props('name')} />
        <Field label="Email" type="email" autoComplete="email" {...props('email')} />
        <Field label="Phone number" type="tel" autoComplete="tel" {...props('phone')} />
        <Field label="Travel date" type="date" min={today()} {...props('date')} />
        <Field label="Number of travellers" type="number" min="1" max="10" {...props('travellers')} />
        {d && <p className="font-bold sm:col-span-2">Total: {money(d.price * Math.max(0, Number(form.travellers) || 0))}</p>}
        <button className="btn sm:col-span-2">Confirm booking</button>
        <p className="text-xs sm:col-span-2">Demo only: details are stored in this browser and nothing is charged.</p>
      </form>
    </section>
  );
}
