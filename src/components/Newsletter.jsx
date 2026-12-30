import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { isEmail } from '../data/validation';
export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const { notify } = useApp();
  const submit = (e) => {
    e.preventDefault();
    if (!isEmail(email)) return setError('Enter a valid email, like name@example.com');
    try { localStorage.setItem('te_newsletter', email.trim()); } catch { return setError('Your browser blocked saving. Allow site storage and try again.'); }
    setError(''); setEmail(''); notify('Subscribed (demo: saved in this browser)');
  };
  return (
    <section className="bg-sun">
      <form onSubmit={submit} noValidate className="wrap py-14 text-center text-deep">
        <h2 className="text-3xl !text-deep">Get trip ideas by email</h2>
        <div className="mx-auto mt-5 flex max-w-md flex-col gap-3 sm:flex-row">
          <input className="input" type="email" aria-label="Email address" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="btn !bg-deep">Subscribe</button>
        </div>
        {error && <p role="alert" className="mt-2 text-sm font-bold">{error}</p>}
      </form>
    </section>
  );
}
